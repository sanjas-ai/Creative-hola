import Image from "next/image";
import Slider from "react-infinite-logo-slider";

const Logoslider = ({ logo }: { logo?: { light: string; dark: string } }) => {
    return (
        <Slider.Slide>
            <Image
                src={logo?.light || ""}
                alt="partner logo"
                height={50}
                width={150}
                
            />

        </Slider.Slide>
    );
};

export default Logoslider;
