import React from "react";
import LocaleContext from "../context/LocaleContext";

function NotFoundPage() {
    const { locale } = React.useContext(LocaleContext);
    return <p>{locale === 'id' ? 'Halaman Tidak Ditemukan' : 'Page Not Found'}</p>
}

export default NotFoundPage;