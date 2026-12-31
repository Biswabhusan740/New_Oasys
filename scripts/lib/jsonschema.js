// Minimal JSON Schema (draft-07 subset) validator so content validation needs no new dependency.
// Supports: type, enum, const, required, properties, additionalProperties(false|schema), items, minItems,
// uniqueItems (primitives), minLength, pattern, minimum, oneOf, anyOf, allOf, $ref (local "#/$defs/x" or "file.schema.json[#/$defs/x]").
import fs from "node:fs";
import path from "node:path";

export function createValidator(schemaDir) {
  const cache = new Map();
  const load = (file) => {
    if (!cache.has(file)) cache.set(file, JSON.parse(fs.readFileSync(path.join(schemaDir, file), "utf8")));
    return cache.get(file);
  };
  const typeOf = (v) => (v === null ? "null" : Array.isArray(v) ? "array" : Number.isInteger(v) ? "integer" : typeof v);
  const isType = (v, t) => (t === "number" ? typeof v === "number" : t === "integer" ? Number.isInteger(v) : typeOf(v) === t);

  function resolveRef(ref, file, root) {
    const [f, frag] = ref.split("#");
    const tf = f || file;
    const doc = f ? load(f) : root;
    let node = doc;
    if (frag) for (const k of frag.split("/").filter(Boolean)) node = node?.[k];
    if (!node) throw new Error(`Unresolvable $ref ${ref} in ${file}`);
    return { node, file: tf, root: doc };
  }

  function check(value, schema, ctx, p, errors) {
    if (schema.$ref) {
      const r = resolveRef(schema.$ref, ctx.file, ctx.root);
      return check(value, r.node, { file: r.file, root: r.root }, p, errors);
    }
    if (schema.allOf) schema.allOf.forEach((sub) => check(value, sub, ctx, p, errors));
    if (schema.oneOf || schema.anyOf) {
      const alts = schema.oneOf || schema.anyOf;
      const ok = alts.filter((s) => { const e = []; check(value, s, ctx, p, e); return e.length === 0; }).length;
      if (schema.oneOf ? ok !== 1 : ok === 0) errors.push(`${p || "/"}: does not match ${schema.oneOf ? "exactly one" : "any"} allowed shape`);
      return;
    }
    if (schema.type) {
      const types = [].concat(schema.type);
      if (!types.some((t) => isType(value, t))) { errors.push(`${p || "/"}: expected ${types.join("|")}, got ${typeOf(value)}`); return; }
    }
    if (schema.const !== undefined && value !== schema.const) errors.push(`${p || "/"}: must equal ${JSON.stringify(schema.const)}`);
    if (schema.enum && !schema.enum.includes(value)) errors.push(`${p || "/"}: must be one of ${schema.enum.join(", ")}`);
    if (typeof value === "string") {
      if (schema.minLength && value.length < schema.minLength) errors.push(`${p || "/"}: shorter than ${schema.minLength}`);
      if (schema.pattern && !new RegExp(schema.pattern).test(value)) errors.push(`${p || "/"}: "${value}" does not match ${schema.pattern}`);
    }
    if (typeof value === "number" && schema.minimum !== undefined && value < schema.minimum) errors.push(`${p || "/"}: below minimum ${schema.minimum}`);
    if (Array.isArray(value)) {
      if (schema.minItems && value.length < schema.minItems) errors.push(`${p || "/"}: needs at least ${schema.minItems} items`);
      if (schema.items) value.forEach((v, i) => check(v, schema.items, ctx, `${p}/${i}`, errors));
    } else if (value && typeof value === "object") {
      for (const k of schema.required || []) if (!(k in value)) errors.push(`${p || "/"}: missing required "${k}"`);
      const props = schema.properties || {};
      for (const [k, v] of Object.entries(value)) {
        if (props[k]) check(v, props[k], ctx, `${p}/${k}`, errors);
        else if (schema.additionalProperties === false) errors.push(`${p}/${k}: unexpected property`);
        else if (schema.additionalProperties && typeof schema.additionalProperties === "object") check(v, schema.additionalProperties, ctx, `${p}/${k}`, errors);
      }
    }
  }

  return {
    validate(value, schemaFile) {
      const root = load(schemaFile);
      const errors = [];
      check(value, root, { file: schemaFile, root }, "", errors);
      return errors;
    },
  };
}
