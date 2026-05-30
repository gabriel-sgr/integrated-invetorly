import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";

import Dashboard from "./pages/Dashboard";
import Report from "./pages/Report";
import Layout from "./component/Layout";
import Visitor from "./pages/Visitor";

import { Navigate } from "react-router-dom";

const isLoggedIn = true; // later connect to session check



function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Login />} />

        <Route
          path="/dashboard"
          element={
            <Layout>
              <Dashboard />
            </Layout>
          }
        />

        <Route
          path="/Report"
          element={
            <Layout>
              <Report />
            </Layout>
          }
        />

        <Route
          path="/Visitor"
          element={
            <Layout>
              <Visitor />
            </Layout>
          }
        />

        

       <Route
          path="/Layout"
          element={
            <Layout>
              <Layout />
            </Layout>
          }
        />
       
        
        <Route
  path="/dashboard"
  element={
    isLoggedIn ? (
      <Layout><Dashboard /></Layout>
    ) : (
      <Navigate to="/" />
    )
  }
/>


      </Routes>
    </BrowserRouter>
  );
}

export default App;