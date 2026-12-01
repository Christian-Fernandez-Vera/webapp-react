import { BrowserRouter, Route, Routes } from "react-router";
import AppLayout from "./layouts/AppLayout";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path=
        
        </Route>

      </Routes>
    </BrowserRouter>
  )

}

