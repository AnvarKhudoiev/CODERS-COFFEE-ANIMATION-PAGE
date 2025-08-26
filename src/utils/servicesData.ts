import Coffe1 from '../assets/coffee1.png';
import Coffe2 from '../assets/coffee3.png';


interface service {
    id: number,
    image: string,
    title: string,
    subtitle: string
}

export const servicesData: service[] = [
    {
        id: 1,
        image: Coffe1,
        title: "Black Coffee",
        subtitle: "lorem ipsum dolor sit amet, consectetur adipiscing elit."
    },
    {
        id: 2,
        image: Coffe2,
        title: "Hot Coffee",
        subtitle: "lorem ipsum dolor sit amet, consectetur adipiscing elit."
    },
    {
        id: 3,
        image: Coffe1,
        title: "Gold Coffee",
        subtitle: "lorem ipsum dolor sit amet, consectetur adipiscing elit."
    }
]