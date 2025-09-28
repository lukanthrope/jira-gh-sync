import React, { useEffect, useState } from "react";

import {
  Box,
  Button,
  ErrorMessage,
  Inline,
  Link,
  Modal,
  ModalBody,
  ModalFooter,
  ModalHeader,
  ModalTitle,
  ModalTransition,
  Strong,
  Text,
} from "@forge/react";
import { invoke } from "@forge/bridge";

export const ConnectScreen = () => {
  const [error, setError] = useState("");
  const [repos, setRepos] = useState([]);
  const [pullRequests, setPullRequests] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const openModal = () => setIsOpen(true);
  const closeModal = () => setIsOpen(false);

  useEffect(() => {
    invoke("fetchGitHubRepos")
      .then(setRepos)
      .catch(() => setError("No data found, please check your GH token"));
  }, []);

  return (
    <>
      <Box>
        <Text>Connect screen</Text>
        {error && <ErrorMessage>{error}</ErrorMessage>}
      </Box>
      <Box>
        {repos.map((repo) => (
          <Box key={repo.id}>
            <Inline>
              <Link href={repo.url} openNewTab>
                {repo.name}
              </Link>
              <Text> - {repo.language ?? "N/A"}</Text>
              <Button
                onClick={() => {
                  invoke("fetchPullRequests", {
                    owner: repo.owner.login,
                    repo: repo.name,
                  })
                    .then(setPullRequests)
                    .then(() => openModal())
                    .catch();
                }}
              >
                See Pull requests
              </Button>
            </Inline>
          </Box>
        ))}
        <ModalTransition>
          {isOpen && (
            <Modal onClose={closeModal}>
              <ModalHeader>
                <ModalTitle>Open Pull requests</ModalTitle>
              </ModalHeader>
              <ModalBody>
                {!pullRequests.length && (
                  <Text>No PR's related to Jira issues found</Text>
                )}
                {pullRequests.map((pr) => (
                  <Inline>
                    <Link openNewTab href={pr.url}>
                      {pr.title}
                    </Link>
                    <Button
                      onClick={() => {
                        invoke("mergePullRequest", {
                          owner: pr.owner,
                          repo: pr.repo,
                          number: pr.number,
                        })
                          .then(() => closeModal())
                          .catch();
                      }}
                    >
                      Merge
                    </Button>
                  </Inline>
                ))}
              </ModalBody>
              <ModalFooter>
                <Button appearance="primary" onClick={closeModal}>
                  Close
                </Button>
              </ModalFooter>
            </Modal>
          )}
        </ModalTransition>
      </Box>
    </>
  );
};
