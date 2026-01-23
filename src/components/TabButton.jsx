const  TabButton =({onClick,children,isSelected})=>{
    return (
        <li>
      <button onClick={onClick} className={isSelected ? 'active':null}>{children}</button>
    </li>
    )
}

export default TabButton;


// onclick();
