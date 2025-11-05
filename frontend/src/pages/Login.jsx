import React, { useEffect } from 'react';
import { Formik, Field, Form, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { useDispatch, useSelector } from 'react-redux';
import { login } from '../features/Auth/authSlice';
import { useNavigate } from 'react-router-dom';

const loginschema = Yup.object().shape({
  email: Yup.string().email("Invalid email").required("Email required"),
  password: Yup.string().required("Password required"),
});

function Login() {
  const { loading, error, access_token } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();


  useEffect(() => {
    if (access_token) {
      navigate("/dashboard");
    }
  }, [access_token, navigate]);

  return (
    <div className="auth-wrapper">
      <div className="auth-container reverse">
        {/* Left: Switch to Signup */}
        <div className="auth-right">
          <h2>Don’t have an account?</h2>
          <p>Create an account to get started.</p>
          <button onClick={() => navigate("/signup")} className="switch-btn">
            Sign Up
          </button>
        </div>

        {/* Right: Login Form */}
        <div className="auth-left">
          <h1>Login</h1>
          <Formik
            initialValues={{ email: "", password: "" }}
            validationSchema={loginschema}
            onSubmit={(values, { resetForm }) => {
              dispatch(login(values));
              resetForm();
            }}
          >
            {({ isSubmitting }) => (
              <Form className="auth-form">
                <Field type="email" name="email" placeholder="Email" />
                <ErrorMessage name="email" component="div" className="error" />

                <Field type="password" name="password" placeholder="Password" />
                <ErrorMessage name="password" component="div" className="error" />

                <button type="submit" disabled={loading || isSubmitting}>
                  {loading ? "Logging in..." : "Login"}
                </button>
              </Form>
            )}
          </Formik>
          {error && <p className="error-message">{error}</p>}
        </div>
      </div>
    </div>
  );
}

export default Login;
