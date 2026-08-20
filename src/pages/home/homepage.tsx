import styles from "./homepage.module.css";
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import {
    Button,
    Title,
    Text,
    SimpleGrid,
    Paper,
    Stack,
    Group,
} from "@mantine/core";
import { ShoppingBag } from "iconsax-reactjs";
import { ROUTES } from "../../routes/routes";
import { useNavigate } from "react-router-dom";

const HomePage = () => {
    const navigate = useNavigate();



    return (
        <div className="container">
            <Stack gap='xl'>
                <section>
                    <Swiper
                        spaceBetween={30}
                        centeredSlides={true}
                        autoplay={{
                            delay: 2500,
                            disableOnInteraction: false,
                        }}
                        pagination={{
                            clickable: true,
                        }}
                        navigation={true}
                        modules={[Autoplay, Pagination, Navigation]}
                        className={styles.mySwiper}
                    >
                        <SwiperSlide>
                            <div className={styles.sliderContainer}>
                                <img src="src/assets/swiper/1.jpg" alt="slider" className={styles.slider} />
                                    <div className={styles.slideContent}>
                                        <Title order={1} c="white">
                                            Летняя распродажа!
                                        </Title>
                                        <Text color="white">
                                            Скидки до 30% на главные товары сезона!
                                        </Text>
                                        <Button size="lg" c="#333" color="#fff" leftSection={<ShoppingBag size={20} />} onClick={() => navigate(ROUTES.PRODUCTS)} mt="md">
                                            Перейти к покупкам
                                        </Button>
                                    </div>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className={styles.sliderContainer}>
                                <img src="src/assets/swiper/2.jpg" alt="slider" className={styles.slider} />
                                    <div className={styles.slideContent}>
                                        <Title order={1} c="white">
                                            Зимняя распродажа!
                                        </Title>
                                        <Text color="white">
                                            Скидки до 50% на главные товары сезона!
                                        </Text>
                                        <Button size="lg" c="#333" color="#fff" leftSection={<ShoppingBag size={20} />} onClick={() => navigate(ROUTES.PRODUCTS)} mt="md">
                                            Перейти к покупкам
                                        </Button>
                                    </div>
                            </div>
                        </SwiperSlide>
                    </Swiper>
                </section>
            </Stack>
        </div>
    );
};

export default HomePage;