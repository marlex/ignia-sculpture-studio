import { Helmet } from "react-helmet-async";

// Renders a JSON-LD <script> block for Google rich results (Product,
// Organization, etc.). `data` is whatever schema.org object this page
// represents; pass an array to emit multiple blocks on one page.
export const StructuredData = ({ data }: { data: object | object[] }) => {
  const items = Array.isArray(data) ? data : [data];
  return (
    <Helmet>
      {items.map((item, i) => (
        <script key={i} type="application/ld+json">
          {JSON.stringify(item)}
        </script>
      ))}
    </Helmet>
  );
};

export default StructuredData;
