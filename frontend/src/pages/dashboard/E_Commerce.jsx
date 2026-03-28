import { useGetPromptQuery } from "../../features/createPrompt/create.Api";
import React from "react";
import Cards from "../../components/layout/dashboard/Landing_Page/Cards";

function E_Commerce() {
  const { data, isLoading, error } = useGetPromptQuery();

  const ecommerce = data?.data?.filter((item) =>
    item?.prompt?.toLowerCase().includes("e-commerce" || "ecommerce"),
  );

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p className="text-4xl font-bold">Error loading data.</p>;

  return (
    <div className="p-12 flex-1">
      <h1 className="text-3xl font-bold text-white mb-6">
        E-Commerce Templates
      </h1>
      {ecommerce?.length === 0 && (
        <p className="text-4xl text-center mt-40 font-bold">
          No templates found.
        </p>
      )}
      <Cards Landing={ecommerce} />
    </div>
  );
}

export default E_Commerce;
