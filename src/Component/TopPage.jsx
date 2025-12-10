import React, {useEffect} from 'react'

export default function TopPage() {

    function ScrollToTopOnMount() {
        useEffect(() => {
            window.scrollTo(0, 0);
        }, []);

        return null;
    }

    return (
        <div><ScrollToTopOnMount /></div>
    )
}
