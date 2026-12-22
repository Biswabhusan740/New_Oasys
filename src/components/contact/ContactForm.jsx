import React, { useEffect, useState } from "react";
import { Formik, Form } from "formik";
import * as Yup from "yup";

import {
  TextField,
  MenuItem,
  Button,
} from "@mui/material";
import { useDispatch } from "react-redux";
import { contactPage } from "../../store/website/websiteThunk";
import { toast } from "react-toastify";

const data = {
  title: "Book Strategy Call",
  submitText: "Submit",
  cancelText: "Cancel",

  fields: [
    {
      name: "first_name",
      label: "First Name",
      type: "text",
      placeholder: "Enter your firdt name",
      required: true,
    },
    {
      name: "last_name",
      label: "Last Name",
      type: "text",
      placeholder: "Enter your last name",
      required: true,
    },
    {
      name: "email",
      label: "Email",
      type: "email",
      placeholder: "Enter your email",
      required: true,
    },
    
    {
      name: "phone",
      label: "Phone",
      type: "tel",
      placeholder: "Enter your contact number",
      required: true,
      maxLength: 10,
    },
    {
      name: "company",
      label: "Company",
      type: "text",
      placeholder: "Enter your company name",
      required: true,
    },
    {
      name: "subject",
      label: "Subject",
      type: "text",
      placeholder: "Enter your subject",
      required: true,
    },
    {
      name: "message",
      label: "Message",
      type: "textarea",
      placeholder: "Enter your Message",
      required: true,
    },
  ],
};

const ContactForm = () => {
  const dispatch = useDispatch();
  const [formConfig, setFormConfig] = useState(data);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const getFormConfig = async () => {
      try {
        setLoading(true);

        // API call here
        // const response = await axios.get("/api/book-strategy-call");
        // setFormConfig(response.data);

        setFormConfig(data);
      } catch (error) {
        console.error("Failed to load form:", error);
      } finally {
        setLoading(false);
      }
    };

    getFormConfig();
  }, []);

  // Initial values
  const getInitialValues = () => {
    if (!formConfig?.fields) {
      return {};
    }

    return formConfig.fields.reduce((values, field) => {
      values[field.name] = field.defaultValue || "";
      return values;
    }, {});
  };

  // Dynamic Yup validation
  const getValidationSchema = () => {
    if (!formConfig?.fields) {
      return Yup.object({});
    }

    const validation = {};

    formConfig.fields.forEach((field) => {
      let rule = Yup.string();

      if (field.type === "email") {
        rule = rule.email("Enter a valid email");
      }

      if (field.required) {
        rule = rule.required(`${field.label} is required`);
      }

      if (field.minLength) {
        rule = rule.min(
          field.minLength,
          `${field.label} must be at least ${field.minLength} characters`
        );
      }

      if (field.maxLength) {
        rule = rule.max(
          field.maxLength,
          `${field.label} must not exceed ${field.maxLength} characters`
        );
      }

      validation[field.name] = rule;
    });

    return Yup.object(validation);
  };

const handleSubmit = async (values,{resetForm}) => {
  try {
    const response = await dispatch(contactPage(values)).unwrap();

    toast.success("Thank you for your inquiry. We’ll be in touch with you soon.");
    resetForm()
  } catch (error) {
    toast.error(error?.message || "Something wents wrong!");
  }
};

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="container">
      <div className="row">

        <div className="col-12">

          <Formik
            initialValues={getInitialValues()}
            validationSchema={getValidationSchema()}
            onSubmit={handleSubmit}
            enableReinitialize
          >
            {({
              values,
              errors,
              touched,
              handleChange,
              handleBlur,
            }) => (
              <Form>

                <div className="row">

                  {formConfig?.fields?.map((field) => (
                    <div
                      className={
                        field.name === "message"
                          ? "col-md-12 mb-3"
                          : "col-md-6 mb-3"
                      }
                      key={field.name}
                    >

                      {field.type === "select" ? (
                        <TextField
                          select
                          fullWidth
                          label={field.label}
                          name={field.name}
                          value={values[field.name] || ""}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          error={
                            touched[field.name] &&
                            Boolean(errors[field.name])
                          }
                          helperText={
                            touched[field.name] &&
                            errors[field.name]
                          }
                        >
                          {field.options?.map((opt) => (
                            <MenuItem
                              key={opt.id}
                              value={opt.id}
                            >
                              {opt.name}
                            </MenuItem>
                          ))}
                        </TextField>
                      ) : (
                        <TextField
                          fullWidth
                          label={field.label}
                          name={field.name}
                        //   type={field.type || "text"}
                            type={field.type === "textarea" ? undefined : field.type}
                            multiline={field.type === "textarea"}
                            rows={field.type === "textarea" ? 4 : undefined}
                          placeholder={field.placeholder || ""}
                          value={values[field.name] || ""}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          error={
                            touched[field.name] &&
                            Boolean(errors[field.name])
                          }
                          helperText={
                            touched[field.name] &&
                            errors[field.name]
                          }
                          inputprops={{
                            maxLength:
                              field.maxLength || undefined,
                          }}
                        />
                      )}

                    </div>
                  ))}

                </div>

                <div className="d-flex justify-content-end mt-3">

                  <Button
                    type="submit"
                    variant="contained"
                    className="oasys-cta oasys-cta--primary"
                  >
                    {formConfig?.submitText || "Submit"}
                  </Button>

                </div>

              </Form>
            )}
          </Formik>

        </div>

      </div>
    </div>
  );
};

export default ContactForm;