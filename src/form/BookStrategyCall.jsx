import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  IconButton,
  CircularProgress,
  MenuItem,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

import { Formik, Form } from "formik";
import * as Yup from "yup";
// import axios from "axios";
const data = {
  title: "Book Strategy Call",
  submitText: "Submit",
  cancelText: "Cancel",
  fields: [
    {
      name: "name",
      label: "Name",
      type: "text",
      placeholder: "Enter your name",
      required: true,
    },
    {
      name: "email",
      label: "Email",
      type: "email",
      placeholder: "Enter your email",
      required: true,
    },
   
    // {
    //   name: "city",
    //   label: "City",
    //   type: "select",
    //   placeholder: "Enter your city",
    //   required: true,
    //   options: [
    //     { id: "01", name: "baleswar" },
    //     { id: "02", name: "bhubaneswar" },
    //   ],
    // },
    {
      name: "contactNumber",
      label: "Contact Number",
      type: "tel",
      placeholder: "Enter your contact number",
      required: true,
      maxLength: 10,
    },
  ],
};

const BookStrategyCall = ({ open, onClose }) => {
  const [formConfig, setFormConfig] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!open) return;

    const getFormConfig = async () => {
      try {
        setLoading(true);

        // const response = await axios.get(
        //   "/api/book-strategy-call"
        // );

        setFormConfig(data);
      } catch (error) {
        console.error("Failed to load form:", error);
      } finally {
        setLoading(false);
      }
    };

    getFormConfig();
  }, [open]);

  // Create initial values dynamically
  const getInitialValues = () => {
    if (!formConfig?.fields) return {};

    return formConfig.fields.reduce((values, field) => {
      values[field.name] = field.defaultValue || "";
      return values;
    }, {});
  };

  // Create Yup validation dynamically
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
          `${field.label} must be at least ${field.minLength} characters`,
        );
      }

      if (field.maxLength) {
        rule = rule.max(
          field.maxLength,
          `${field.label} must not exceed ${field.maxLength} characters`,
        );
      }

      validation[field.name] = rule;
    });

    return Yup.object(validation);
  };

  const handleSubmit = async (values) => {
    try {
      console.log("Form Data:", values);

      // Your API
      //   const response = await axios.post(
      //     "/api/book-strategy-call",
      //     values
      //   );

      console.log("Response:", response.data);

      onClose();
    } catch (error) {
      console.error("Submit failed:", error);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
        className="modal-title-bar"
      >
        {formConfig?.title || "Book Strategy Call"}

        <IconButton onClick={onClose}>
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      {loading ? (
        <DialogContent
          sx={{
            display: "flex",
            justifyContent: "center",
            padding: 5,
          }}
        >
          <CircularProgress />
        </DialogContent>
      ) : formConfig ? (
        <Formik
          initialValues={getInitialValues()}
          validationSchema={getValidationSchema()}
          onSubmit={handleSubmit}
          enableReinitialize
        >
          {({ values, errors, touched, handleChange, handleBlur }) => (
            <Form>
              <DialogContent>
                {formConfig.fields.map((field) =>
                  field.type === "select" ? (
                    <TextField
                      key={field.name}
                      select
                      fullWidth
                      label={field.label}
                      name={field.name}
                      margin="normal"
                      value={values[field.name] || ""}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={touched[field.name] && Boolean(errors[field.name])}
                      helperText={touched[field.name] && errors[field.name]}
                    >
                      {field.options?.map((opt) => {
                        return (
                          <MenuItem key={opt?.id} value={opt?.id}>
                            {opt?.name}
                          </MenuItem>
                        );
                      })}
                    </TextField>
                  ) : (
                    <TextField
                      key={field.name}
                      fullWidth
                      label={field.label}
                      name={field.name}
                      type={field.type || "text"}
                      placeholder={field.placeholder || ""}
                      margin="normal"
                      value={values[field.name] || ""}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={touched[field.name] && Boolean(errors[field.name])}
                      helperText={touched[field.name] && errors[field.name]}
                      inputprops={{ maxLength: field.maxLength || undefined }}
                    />
                  ),
                )}
              </DialogContent>

              <DialogActions sx={{ px: 3, pb: 2 }}>
                <Button
                  type="button"
                  variant="outlined"
                  onClick={onClose}
                  className="oasys-cta oasys-cta--secondary"
                >
                  {formConfig.cancelText || "Cancel"}
                </Button>

                <Button
                  type="submit"
                  variant="contained"
                  className="oasys-cta oasys-cta--primary"
                >
                  {formConfig.submitText || "Submit"}
                </Button>
              </DialogActions>
            </Form>
          )}
        </Formik>
      ) : null}
    </Dialog>
  );
};

export default BookStrategyCall;
