import React from 'react';
import { Formik, Field, Form, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { useDispatch, useSelector } from 'react-redux';
import { signup } from '../features/Auth/authSlice';
import { useNavigate } from 'react-router-dom';


const signupschema = Yup.object().shape({
  name: Yup.string().required("Full name required"),
  email: Yup.string().email("Invalid email").required("Email is required"),
  phone_number: Yup.string()
    .matches(/^[0-9]+$/, "Phone number must only contain digits")
    .required("phone number required"),
  password: Yup.string()
    .min(8, "Password must be atleast 8 characters")
    .required("password required"),
  confirmpassword: Yup.string()
    .oneOf([Yup.ref("password"), null], "passwords must match")
    .required("confirm your password"),
});

function Signup() {
  const { loading, error } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  return (
    <div className="auth-wrapper">
      <div className="auth-container">
        {/* Left: Signup Form */}
        <div className="auth-left">
          <h1>Sign Up</h1>
          <Formik
            initialValues={{ name: "", email: "", phone_number: "", password: "", confirmpassword: "" }}
            validationSchema={signupschema}
            onSubmit={async (values, { resetForm }) => {
              dispatch(signup(values));
              resetForm();
              navigate("/login")
            }}
          >
            {({ isSubmitting }) => (
              <Form className="auth-form">
                <Field type="text" name="name" placeholder="Full name" />
                <ErrorMessage name="name" component="div" className="error" />

                <Field type="email" name="email" placeholder="Email" />
                <ErrorMessage name="email" component="div" className="error" />

                <Field type="tel" name="phone_number" placeholder="Phone number" />
                <ErrorMessage name="phone_number" component="div" className="error" />

                <Field type="password" name="password" placeholder="Password" />
                <ErrorMessage name="password" component="div" className="error" />

                <Field type="password" name="confirmpassword" placeholder="Confirm password" />
                <ErrorMessage name="confirmpassword" component="div" className="error" />

                <button type="submit" disabled={loading || isSubmitting}>
                  {loading ? "Submitting..." : "Sign Up"}
                </button>
              </Form>
            )}
          </Formik>
          {error && <p className="error-message">{error}</p>}
        </div>

        {/* Right: Switch to Login */}
        <div className="auth-right">
          <h2>Already have an account?</h2>
          <p>Log in to continue managing your account.</p>
          <button onClick={() => navigate("/login")} className="switch-btn">Login</button>
        </div>
      </div>
    </div>
  );
}

export default Signup;
