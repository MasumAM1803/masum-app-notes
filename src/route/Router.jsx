import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import Archived from "../pages/Notes/Archived";
import Detail from "../pages/Notes/Detail";
import Add from "../pages/Notes/Add";
import NotFoundPage from "../pages/NotFound";

function Router() {
    return (
        <>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/add" element={<Add />} />
              <Route path="/notes/:id" element={<Detail />} />
              {/* <Route path="/active-notes" element={<ActiveNotes />} /> */}
              <Route path="/notes/archived" element={<Archived />} />
              <Route path="/*" element={<NotFoundPage />} />
            </Routes>
        </>
    )
}

export default Router;