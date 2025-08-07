import React from "react";
import { HydraAdmin } from "@api-platform/admin";

const App = () => (
  <HydraAdmin entrypoint="https://localhost:8000/api" />);

export default App;