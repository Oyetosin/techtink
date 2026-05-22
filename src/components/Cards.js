import data from "../Data.json";

const MyComponent = () => {
  return (
    <div>
      {data.map((item, index) => (
        <div key={index}>
          <img src={item.image} alt={item.title} />
          <h3>{item.title}</h3>
        </div>
      ))}
    </div>
  );
};

export default MyComponent;