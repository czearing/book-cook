import * as React from "react";
import { signIn } from "next-auth/react";

import styles from "./LandingPage.module.css";
import { GoogleSignInButton } from "../Auth/GoogleSignInButton";
import { BookCookIcon } from "../BookCookIcon";

const LandingPage = (): React.ReactElement => {
  const handleGoogle = () => {
    void signIn("google");
  };

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <BookCookIcon size={76} />
        <h1 className={styles.title}>Book Cook</h1>
        <p className={styles.subtitle}>Your favorite recipes in one place.</p>
        <GoogleSignInButton className={styles.signIn} onClick={handleGoogle} />
      </div>
    </div>
  );
};

export default LandingPage;
