import { ColorRing } from "react-loader-spinner";

const FallBack = () => {

    return <div className="h-screen flex justify-center items-center">
        <ColorRing
            visible={true}
            height="80"
            width="80"
            ariaLabel="color-ring-loading"
            wrapperStyle={{}}
            wrapperClass="color-ring-wrapper"
            colors={['#e15b64', '#f47e60', '#f8b26a', '#abbd81', '#13b0f5', '#e70faa']}
        />
    </div>
};
export default FallBack;