
export const Tabs = ({ children, button ,bottonContainer= 'menu'}) => {
    const BottonContainer = bottonContainer
  return (
    <>
      <BottonContainer>{button}</BottonContainer>
      {children}
    </>
  );
};
