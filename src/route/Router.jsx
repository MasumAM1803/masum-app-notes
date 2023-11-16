import React from "react";
import { Routes, Route } from "react-router-dom";
import Login from "../pages/Auth/Login";
// import Home from "../pages/Home";
// import Add from "../pages/Add";
// import Detail from "../pages/Detail";
// import ActiveNotes from "../pages/ActiveNotes";
// import ArchiveNotes from "../pages/ArchiveNotes";
import NotFoundPage from "../pages/404";

function Router() {
    return (
        <>
            <Routes>
              {/* <Route path="/" element={<Home />} /> */}
              {/* <Route path="/add" element={<Add />} />
              <Route path="/note/:id" element={<Detail />} />
              <Route path="/active-notes" element={<ActiveNotes />} />
              <Route path="/archive-notes" element={<ArchiveNotes />} /> */}
              <Route path="/*" element={<NotFoundPage />} />
            </Routes>
        </>
    )
}

export default Router;