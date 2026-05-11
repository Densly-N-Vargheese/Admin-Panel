import { Link, useLocation } from "react-router-dom";

const Breadcrumbs = () => {
  const location = useLocation();
  const paths = location.pathname.split("/").filter(Boolean);

  return (
    <nav className="mt-20 md:mx-10 md:-mb-5 text-slate-400">
      {paths.map((path, index) => {
        const routeTo = `/${paths.slice(0, index + 1).join("/")}`;
        const isLast = index === paths.length - 1;

        return isLast ? (
          <span key={routeTo}> / {path}</span>
        ) : (
          <Link key={routeTo} to={routeTo} className="hover:text-blue-800">
            / {path}
          </Link>
        );
      })}
    </nav>
  );
};

export default Breadcrumbs;