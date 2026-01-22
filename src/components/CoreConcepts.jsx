
export default function CoreConcepts({image,title,description}) {
  return (
    <li className="flex flex-col justify-center w-fit ">
      <img src={image} alt={title} className="object-cover  " />
      <h3 className="capitalize font-bold">{title}</h3>
      <p>{description}</p>
    </li>
  );
}