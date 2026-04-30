// "use client";

// import Link from "next/link";
// import Image from "next/image";
// // import userAvatar from "@/assets/user.png";
// // If you have NavLink component, import it
// // import NavLink from "./NavLink";

// const Navbar = () => {
//   return (
//     <nav className="mt-6 border-b">
//       <div className="container mx-auto flex justify-between items-center gap-4 py-3">

//         {/* Left (Logo or Empty) */}
//         <div className="text-xl font-bold">
//           <Link href="/">Plxgen</Link>
//         </div>

//         {/* Middle (Nav Links) */}
//         <ul className="flex items-center text-gray-700 gap-6">
//           <li>
//             <Link href="/" className="hover:text-purple-500">
//               Home
//             </Link>
//             {/* Or use:
//             <NavLink href="/">Home</NavLink>
//             */}
//           </li>
//           <li>
//             <Link href="/about" className="hover:text-purple-500">
//               About
//             </Link>
//           </li>
//           <li>
//             <Link href="/career" className="hover:text-purple-500">
//               Career
//             </Link>
//           </li>
//         </ul>

//         {/* Right (User + Button) */}
//         <div className="flex items-center gap-3">
//           {/* <Image
//             src={userAvatar}
//             alt="User avatar"
//             width={50}
//             height={50}
//             className="rounded-full"
//           /> */}

//           <Link href="/login">
//             <button className="px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition">
//               Login
//             </button>
//           </Link>
//         </div>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;


"use client";
import Image from "next/image";
import Link from "next/link";

const Navbar = () => {
  return (
    <div className="border-b px-2">
      <nav className=" flex justify-between items-center  py-3 max-w-7xl mx-auto w-full">
        <div className="flex gap-2 items-center">
          <Image
            src={"/logo.png"}
            alt="logo"
            loading="eager"
            width={30}
            height={30}
            className="object-cover h-auto w-auto"
          />
          <h3 className="font-black text-lg">pixgen.</h3>
        </div>

        <ul className="flex items-center gap-5 text-sm">
          <li>
            <Link href={"/"}>Home</Link>
          </li>
          <li>
            <Link href={"/all-photos"}>All Photos</Link>
          </li>
          <li>
            <Link href={"/pricing"}>Pricing</Link>
          </li>
          <li>
            <Link href={"/profile"}>Profile</Link>
          </li>
        </ul>

        <div className="flex gap-4 ">
          <ul className="flex items-center  text-sm gap-5">
            <li>
              <Link href={"/signup"}>SignUp</Link>
            </li>
            <li>
              <Link href={"/signin"}>SignIn</Link>
            </li>
          </ul>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;