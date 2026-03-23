import { createBrowserRouter } from "react-router-dom";
import { App } from "../App";
import { Home } from "../pages/Home"
import { CountryDetails }  from "../pages/CountryDetails"
import { About } from "../pages/About"
import { Countries } from "../pages/Countries";

export const router = createBrowserRouter ([
    {
        path: "/",
        element: <App />,
        children: [
            {index: true, element: <Home />},
            { path: "countries", element: <Countries /> },
            {
                path: "countryDetails/:code",
                element: <CountryDetails />,
            },
            {path: "about", element: <About /> },
        ]
    }
])