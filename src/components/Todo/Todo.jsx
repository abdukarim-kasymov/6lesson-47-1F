export const Todo = ({ title, description }) => {
    return (
        <li>
            <h3>
                <strong>название: </strong>
                {title}
            </h3>
            <p>
                <strong>описание: </strong>
                {description}
            </p>
        </li>
    );
};
