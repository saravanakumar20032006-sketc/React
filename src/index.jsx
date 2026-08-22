import React, { lazy, Suspense, useEffect, useState } from "react";
import ReactDOM from "react-dom/client";
import "../src/index.css";

import Header from "../src/components/Header";
import HeroSection from "./pages/HeroSection";
import Footer from "./components/Footer";
import { ProductSection, ProductCard } from "./pages/ProductSection";
import Counter from "./pages/Counter";
import Comments from "./pages/Comments";
import {createBrowserRouter, Link, Outlet, RouterProvider, useParams} from "react-router-dom";
import HomePage from "./pages/HomePage";
// import ProductDetail from "./pages/ProductDetail";
import ErrorPage from "./pages/ErrorPage";
import Contact from "./pages/Contact/Contact";
import ComponentA from "./pages/Component/ComponentA";
import { AppProvider } from "./context/AppContext";
import ComponentC from "./pages/Component/ComponentC";
import Expensive from "./pages/Expensive";

const ProductDetail = lazy(() => import ("./pages/ProductDetail"));

const ReactHeadingElement = React.createElement(
  "h1",
  null,
  "Hello React Develop ❤️‍🩹",
); // <h1>Hello React Develop....</h1>

// Facebook developers do like this
// They are indroducing jsx
// jsx ==> html in Js, HTML like Syntax,XML like syntax
// Browser understand JS But browser understand JSX
// bable.js                            => Browser understand
//JSX         => React.CreateElement() => JS OBJECT
 const saro = <p>Hello saro</p>


 const AppLayout = () => {
  
// console.log("before 1");

// useEffect(() => {
//   console.log("after 2");              useEffect();
//   });

//   console.log("called 3");
          
// var [count, setCount] = useState(10);

// var [name, setName] = useState("Saravana");
// const [toggle, setToggle] =useState("ranjith");

// useEffect(() => {
//   console.log("called use effect");
//   setCount(count +1);
//   console.log("counte", count);
//   },[ name,toggle]);
  

  return (
    <>
    <Header />
    <Outlet />
    {/* { if path == "/" => element
           else if == "/HomePage" => element} */}
    <Footer />
    {/* <Counter /> */}
    {/* <p> para element...</p>
    <h1>Count: {count}</h1>

    <h1>{name}</h1>
    <button onClick={() => {
      setName("Kumar");
    }}
    >
      Change
      </button>
      <br/>
      <h1>{toggle}</h1>
    <button onClick={() => {
      setToggle("Ramesh");
    }}
    >
      Change
      </button> */}
    {/* <Comments /> */}
   
    </>
    
  );
 };

 
 
 const Route = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,   //Navbar,Footer
    children: [
      {
        path: "/",
        element: <HomePage/>,
      },
      {
        path: "/counter",
        element: <Counter />,
      },
      {
        path: "/comments",
        element: <Comments />,
      },
      {
        path: "product/:product_id",
        element: (
          <Suspense fallback={<div className=" font-bold text-[28px]"> is building...</div>} >
            <ProductDetail />
          </Suspense>
        ),
      },
      {
        path: "/contact",
        element: <Contact/>
      },
      {
        path: "/component",
        element: <ComponentC />
      },
      {
        path: "/expensive",
        element: <Expensive />
      },
    ],
    errorElement: <ErrorPage/> ,
  },
 ]);

const reactRoot = ReactDOM.createRoot(document.getElementById("root"));
reactRoot.render( <AppProvider>
<RouterProvider router={Route} />
</AppProvider>,
);

