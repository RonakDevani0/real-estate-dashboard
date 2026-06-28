export default function StatsCard({ title, value, subTitle, color }) {
  return (
    <div className="flex flex-col p-5 w-48 rounded-xl shadow" style={{background:"#F5F4ED"}}>
      
      <h6 className="text-sm">
        {title}
      </h6>

      <p className="text-2xl font-bold mt-2">
        {value}
      </p>

      <h6 style={{color:color?color:""}}>{subTitle}</h6>

    </div>
  );
}