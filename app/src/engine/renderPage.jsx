import pageRegistry from "./pageRegistry";

export default function RenderPage(props) {

    const Component =
        pageRegistry[props.page.type];

    if (!Component) {

        return (

            <div>

                Unknown page type:

                {" "}

                {props.page.type}

            </div>

        );

    }

    return <Component {...props} />;

}