import {
  StyleSheet,
  Text,
  TextInput,
  View,
  TouchableOpacity,
} from "react-native";
import React from "react";
import { Formik } from "formik";
import { useState } from "react";
import * as Yup from "yup";
import BouncyCheckbox from "react-native-bouncy-checkbox";

const EmployeeForm = () => {
  // name, email, phone, password, confirmpassword

  const { showpassword, setShowpassword } = useState(false);

  const validationSchema = Yup.object().shape({
    name: Yup.string()
      .min(3, "Name must be at least 3 characters")
      .required("Name is required"),
    email: Yup.string().email("Invalid email Format").required(),
    phone: Yup.string().matches(/^\d{10}$/, "Phone number must be 10 digits"),
    password: Yup.string()
      .min(6, "Password must be at least 6 Characters")
      .max(20, "Password must not exceed 20 characterss")
      .required("Password required"),
    confirmPassword: Yup.string().oneOf(
      [Yup.ref("password"), undefined],
      "Password Must Match"
    ),
  });

  return (
    <View style={styles.container}>
      <Formik
        // form initial values
        initialValues={{
          name: "",
          email: "",
          phone: "",
          password: "",
          confirmPassword: "",
        }}
        validationSchema={validationSchema}
        onSubmit={(values) =>
          console.log("Form Submitted with the following Values", values)
        }
      >
        {({
          handleChange,
          handleBlur,
          handleSubmit,
          values,
          errors,
          touched,
        }) => (
          <>
            <Text style={styles.label}> Name</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter you name"
              onChangeText={handleChange("name")}
              onBlur={handleBlur("name")}
              value={values.name}
            />
            {touched.name && errors.name && (
              <Text style={styles.error}>{errors.name}</Text>
            )}

            <Text style={styles.label}>Email</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter you email"
              onChangeText={handleChange("email")}
              onBlur={handleBlur("email")}
              value={values.email}
            />
            {touched.email && errors.email && (
              <Text style={styles.error}>{errors.email}</Text>
            )}
            <Text style={styles.label}>Phone Number</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter you phone"
              onChangeText={handleChange("phone")}
              onBlur={handleBlur("phone")}
              value={values.phone}
            />
            {touched.phone && errors.phone && (
              <Text style={styles.error}>{errors.password}</Text>
            )}

            <Text style={styles.label}>Password</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter you password"
              onChangeText={handleChange("password")}
              onBlur={handleBlur("password")}
              value={values.password}
              secureTextEntry={!showPassword}
            />
            {touched.phone && errors.phone && (
              <Text style={styles.error}>{errors.password}</Text>
            )}

            <Text style={styles.label}>Confirm Password</Text>
            <TextInput
              style={styles.input}
              placeholder="Confirm you password"
              onChangeText={handleChange("confirmPassword")}
              onBlur={handleBlur("confirmPassword")}
              value={values.confirmPassword}
              secureTextEntry={!showPassword}
            />
            {touched.confirmPassword && errors.confirmPassword && (
              <Text style={styles.error}>{errors.confirmPassword}</Text>
            )}

            <BouncyCheckbox
              size={25}
              fillColor="#007bff"
              unFillColor="#ffff"
              text="show Password"
              iconStyle={{ borderColor: "none" }}
              onPress={(isChecked) => setShowpassword(isChecked)}
            ></BouncyCheckbox>

            <TouchableOpacity style={styles.submitButton} onPress={()=>handleSubmit}>
              <Text style={styles.submitButtonText}></Text>

            </TouchableOpacity>
          </>
        )}
      </Formik>
    </View>
  );
};

export default EmployeeForm;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f8f9fa",
    justifyContent: "center",
    width: "100%",
  },
  label: {
    fontSize: 10,
    fontWeight: "bold",
    marginBottom: 8,
    color: "#333",
  },
  input: {
    height: 40,
    borderColor: "#ced4da",
    borderWidth: 1,
    borderRadius: 4,
    paddingHorizontal: 20,
    marginBottom: 12,
    backgroundColor: "#fff",
  },
  error: {
    color: "red",
  },
  submitButton: {
    backgroundColor: "#007bff",
    paddingVertical: 12,
    borderRadius: "center",
    marginTop:10,
  },
  submitButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight:"bold"
  }
});
