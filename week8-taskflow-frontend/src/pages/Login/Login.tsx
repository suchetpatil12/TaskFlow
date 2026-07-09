import { useState } from "react";

import Logo from "../../components/auth/Logo";
import AuthHeader from "../../components/auth/AuthHeader";
import AuthTabs from "../../components/auth/AuthTabs";
import LoginForm from "../../components/auth/LoginForm";
import RegisterForm from "../../components/auth/RegisterForm";

const Login = () => {

  const [tab, setTab] = useState(0);

  return (
    <>

      <Logo />

      <AuthTabs
        value={tab}
        onChange={(_, value) => setTab(value)}
      />

      {tab === 0 ? (
        <>
          <AuthHeader
            title="Welcome Back 👋"
            subtitle="Sign in to your TaskFlow account to continue."
          />

          <LoginForm
            goToRegister={() => setTab(1)}
          />
        </>
      ) : (
        <>
          <AuthHeader
            title="Create Account"
            subtitle="Create your TaskFlow account."
          />

          <RegisterForm
            goToLogin={() => setTab(0)}
          />
        </>
      )}

    </>
  );

};

export default Login;