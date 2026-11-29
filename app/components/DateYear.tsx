export default async function DateYear(){
    "use cache";
    const year = new Date().getFullYear()
    return (<span>
        {year}
    </span>)
}