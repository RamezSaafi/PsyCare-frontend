import { useState, useEffect } from "react";

const useSpringBoot = (fn, dependencies = []) => {
    const [data, setData] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            setIsLoading(true);
            try {
                const result = await fn();
                setData(result);
            } catch (err) {
                setError(err);
                console.error("Error fetching data:", err);
            } finally {
                setIsLoading(false);
            }
        };

        fetchData();
    }, dependencies); // Spread dependencies

    return { data, isLoading, error };
};

export default useSpringBoot;
