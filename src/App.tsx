// File: App.tsx located in app-name/src/

import Header from "../src/components/Header/page"
import Navbar from "../src/components/Navbar/page"
import Footer from "../src/components/Footer/page"

import Home from "../src/pages/Home/page"
import Register from "../src/pages/Register/page"
import Login from "../src/pages/Login/page"
import Diary from "../src/pages/Diary/page"



export default function App() {
  return (
    <div style={{ backgroundColor: "black", color: "white", padding: "5px" }}>
      <h1>This is main componenet (App.tsx)</h1>
      {/* container 1: header */}
      <Header />
      {/* container 2: Navbar */}
      <Navbar />
      {/* container 3: Home Page */}
      <Home />
      {/* container 4: Registration */}
      <Register />
      {/* container 5: Login */}
      <Login />
      {/* container 6: Diary */}
      <Diary />
      {/* container 7: Footer */}
      <Footer />
    </div>
  );
}