'use client';

import { useFormState, useFormStatus } from 'react-dom';
import '../(dashboard)/admin.css';
import { loginAction, type LoginState } from './actions';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className="btn btnPrimary" disabled={pending}>
      {pending ? 'Checking…' : 'Sign in'}
    </button>
  );
}

export default function AdminLoginPage({
  searchParams,
}: {
  searchParams: { from?: string };
}) {
  const initialState: LoginState = {};
  const [state, formAction] = useFormState(loginAction, initialState);

  return (
    <div className="loginBox">
      <h1>Admin sign in</h1>
      <form action={formAction} className="form">
        <input type="hidden" name="from" value={searchParams?.from || '/admin'} />
        <div className="field">
          <label htmlFor="password">Password</label>
          <input id="password" name="password" type="password" autoFocus required />
        </div>
        {state?.error && <div className="errorText">{state.error}</div>}
        <SubmitButton />
      </form>
    </div>
  );
}
