import ReactDOM from 'react-dom';
import React from 'react';
import App from "./components/App";
import { AuthClient } from "@dfinity/auth-client";

const init = async () => { 
  const authClient = await AuthClient.create();

  if (await authClient.isAuthenticated()) {
    handleAuthenticated(authClient);
  } else {
    await authClient.login({
      identityProvider: "https://identity.ic0.app/#authorize",
      onSuccess: () => {
        handleAuthenticated(authClient);
      }
    });
  }
};  

async function handleAuthenticated(authClient) {
  const identity = await authClient.getIdentity();
  const principal = typeof identity.getPrincipal === 'function' 
    ? identity.getPrincipal() 
    : identity._principal;
  const userPrincipal = principal ? principal.toString() : "";
  console.log("Authenticated Principal:", userPrincipal);
  ReactDOM.render(<App loggedInPrincipal={userPrincipal} />, document.getElementById("root"));
}

init();