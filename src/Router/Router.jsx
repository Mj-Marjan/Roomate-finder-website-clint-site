import { createBrowserRouter } from "react-router";
import MainLayout from "../Layout/MainLayout";
import Home from "../Pages/Home";
import AddFindRoommate from "../Pages/AddFindRoommate";
import MyListings from "../Pages/MyListing/MyListings";
import ContactDetails from "../Pages/ContactDetails";
import TermsConditions from "../Pages/TermsConditions";
import Login from "../Pages/Login";
import Register from "../Pages/Register";
import PrivetRout from "./PrivetRout";
import Feature from "../Components/FeaturedRoommate/Feature";
import AllData from "../Pages/Browsing/AllData";
import DetailsMap from "../Pages/DetailsPage/DetailsMap";
import EditInformation from "../Pages/EditInformation";
import { path } from "framer-motion/client";
import NotFound from "../Pages/NotFound";
import Benifit from "../Components/Benifits/Benifit";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout></MainLayout>,
    children: [
      {
        path: "/",
        loader: () => fetch("https://roomate-finder-website-server.vercel.app/person"),
        element: <Home></Home>,
      },
      {
        path: "/addfindromate",
        // Component:AddFindRoommate
        element: (
          <PrivetRout>
            <AddFindRoommate></AddFindRoommate>
          </PrivetRout>
        ),
      },
      {
        path: "/allData",
        loader: () => fetch("https://roomate-finder-website-server.vercel.app/person"),
        element:<AllData></AllData>
      },
      {
        path: "/mylistings",
        element: (
          <PrivetRout>
            <MyListings></MyListings>
          </PrivetRout>
        ),
      },
      {
        path: "/terms",
        element: <ContactDetails></ContactDetails>,
      },
      {
        path: "/privacy",
        element: <TermsConditions></TermsConditions>,
      },
      {
        path: "/login",
       element: <Login></Login>,
      },
      {
        path: "/register",
        element: <Register></Register>,
      },
      {
        path: "/featured",
        element: <Feature></Feature>,
      },
      {
        path: "/details/:id",
        loader: ({params})=> fetch(`https://roomate-finder-website-server.vercel.app/person/${params.id}`),
        element:<DetailsMap></DetailsMap>
      },
      {
        path: "/edit-listing/:id",
        loader: ({params})=> fetch(`https://roomate-finder-website-server.vercel.app/person/${params.id}`),
        element:<EditInformation></EditInformation>
      },
      {
        path:"/benefits",
        element:<Benifit></Benifit>
      }
    ],
  },
  {
    path: "*",
  element: <NotFound></NotFound>
  }
]);

export default router;
