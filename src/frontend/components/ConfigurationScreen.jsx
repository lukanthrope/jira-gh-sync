import React, { useState } from "react";
import { Text, Button, Textfield, ErrorMessage } from "@forge/react";
import { invoke } from "@forge/bridge";

export const ConfigurationScreen = () => {
  const [token, setToken] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [error, setError] = useState(false);

  return (
    <>
      <Text>
        Add your GH API token. If you've already added, it will be overwritten
      </Text>
      {successMessage && <Text>{successMessage}</Text>}
      <Textfield
        type="password"
        placeholder="Your GH API token.."
        onChange={(e) => setToken(e.target.value)}
      />
      {error && (
        <ErrorMessage>
          Something went wrong, please check your token
        </ErrorMessage>
      )}
      <Button
        onClick={() => {
          if (!token.trim()) return;

          invoke("storeGitHubToken", { token })
            .then(() =>
              setSuccessMessage(
                "The token is set. Please, proceed the connect screen"
              )
            )
            .catch(() => setError(true));
        }}
      >
        Add
      </Button>
    </>
  );
};
