import React from "react";
import { CardBody, CardContainer, CardItem } from "./3d-card";
import './index.css';

export default function Contact(props) {
  return (
    <section className="bg-yellow-500">
        <CardContainer className="inter-var">
        <CardBody className="bg-white rounded-xl p-6 border border-gray-200 shadow-md dark:bg-black dark:border-white/[0.2]">
            <CardItem translateZ={50}>
            <img
                src={props.img}
                alt={`Photo of ${props.name}`}
                className="w-50 h-40 object-cover rounded-lg mb-4 group-hover/card:shadow-xl"
            />
            </CardItem>

            <CardItem translateZ={60} as="h3" className="text-lg font-bold text-gray-800 dark:text-white">
            {props.name}
            </CardItem>

            <CardItem translateZ={40} as="div" className="flex items-center gap-2 mt-3">
            <img src="./images/phone-icon.png" alt="phone icon" className="w-4 h-4" />
            <p className="text-gray-600 dark:text-gray-300">{props.phone}</p>
            </CardItem>

            <CardItem translateZ={40} as="div" className="flex items-center gap-2 mt-2">
            <img src="./images/mail-icon.png" alt="mail icon" className="w-4 h-4" />
            <p className="text-gray-600 dark:text-gray-300">{props.email}</p>
            </CardItem>
        </CardBody>
        </CardContainer>
    </section>
  );
}
