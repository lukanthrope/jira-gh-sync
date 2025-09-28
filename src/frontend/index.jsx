import React from "react";
import ForgeReconciler, {
  Text,
  Button,
  Box,
  Tabs,
  TabList,
  Tab,
  TabPanel,
} from "@forge/react";
import { ConfigurationScreen } from "./components/ConfigurationScreen";
import { ConnectScreen } from "./components/ConnectScreen";

const App = () => {
  return (
    <>
      <Text>Pages</Text>
      <Tabs>
        <TabList>
          <Tab>Connect</Tab>
          <Tab>Configuration</Tab>
        </TabList>

        <TabPanel>
          <Box>
            <ConnectScreen />
          </Box>
        </TabPanel>
        <TabPanel>
          <Box>
            <ConfigurationScreen />
          </Box>
        </TabPanel>
      </Tabs>
    </>
  );
};
ForgeReconciler.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
