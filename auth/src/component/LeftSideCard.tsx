import { Heading } from "../reusable-component/Heading"
import DataHolder from "./DataHolder"
import { DescriptionCard } from "./DescriptionCard"

const LeftSideCard = () => {
    return (
        <div className="flex flex-col justify-center item-center gap-4 p-10">
            <div className='fixed top-20 z-50'>
                <Heading />
            </div>
            <DescriptionCard />
            <DataHolder />
        </div>
    )
}

export default LeftSideCard