import styles from '../Form.module.css';
import { useFormik } from 'formik';
import { schema } from "../schemas/signUpValidationSchema";
import { useState } from 'react';
import { TYPE_MODAL } from '../typeModeHelper';
import { onRegistration } from '../../../redux/auth/auth';
import { changeAuthMode } from '../../../redux/auth/auth';
import { useAppDispatch } from '../../../redux/type';
import { completeRegistrationSettings } from '../../../services/firebase/auth';

type props = {
  setModalOpen:(isOpen:boolean)=>void
}

export default function SignUpForm({ setModalOpen }:props) {

  const [backError, setBackError] = useState<string|null>(null);
  const [pendingUid, setPendingUid] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const dispatch = useAppDispatch();

  const formik = useFormik({
    initialValues: {
      email: '',
      password: '',
      confPassword: ''
    },
    onSubmit: values => {
      if (pendingUid) {
        retrySettings();
      } else {
        userSignUp(values.email, values.password);
      }
    },
    validationSchema: schema

  });


  const userSignUp = async (email: string, password:string) => {
    setIsSubmitting(true);
    const userData = await dispatch(onRegistration({ email, password }));
    if (!onRegistration.fulfilled.match(userData)) {
      setBackError('Unable to create your account. Please try again.');
    } else if (!userData.payload.ok) {
      const payload = userData.payload;
      if (payload.data?.uid) {
        setPendingUid(payload.data.uid);
        setBackError('Your account was created, but its settings could not be saved. Please try again.');
      } else {
        setBackError(payload.code || 'Unable to create your account. Please try again.');
      }
    } else {
      setModalOpen(false) 
    }
    setIsSubmitting(false);
  }

  const retrySettings = async () => {
    if (!pendingUid) return;
    setIsSubmitting(true);
    const result = await completeRegistrationSettings(pendingUid);
    if (result.ok) {
      setModalOpen(false);
    } else {
      setBackError(result.code === 'settings/user-changed'
        ? 'The signed-in user changed. Sign in to the new account and contact support to complete setup.'
        : 'Your account was created, but its settings could not be saved. Please try again.');
    }
    setIsSubmitting(false);
  };
  return (

    <form className={styles.userForm} action="" onSubmit={formik.handleSubmit}>
      <label htmlFor="email">Email</label>
      <input onChange={formik.handleChange} value={formik.values.email} id='email' type="email" placeholder="enter your email..." />

      {formik.touched.email && formik.errors.email ? (
        <div>{formik.errors.email}</div>
      ) : null}

      <label htmlFor="password">Password</label>
      <input onChange={formik.handleChange} id='password' value={formik.values.password} type="password" placeholder="enter your password..." />

      {formik.touched.password && formik.errors.password ? (
        <div>{formik.errors.password}</div>
      ) : null}

      <label htmlFor="confPassword">Confirm</label>
      <input onChange={formik.handleChange} id='confPassword' value={formik.values.confPassword} type="password" placeholder="confirm your password..." />

      {formik.touched.confPassword && formik.errors.confPassword ? (
        <div>{formik.errors.confPassword}</div>
      ) : null}

      <p>Already have an account? <span onClick={() => dispatch(changeAuthMode(TYPE_MODAL.SIGN_IN))}>Sign In</span></p>
      {pendingUid
        ? <button type="button" disabled={isSubmitting} onClick={retrySettings}>Retry settings setup</button>
        : <button type='submit' disabled={isSubmitting}>Sign Up</button>}
      {backError && <div className="error" role="alert">{backError}</div>}
    </form>

  )
}
