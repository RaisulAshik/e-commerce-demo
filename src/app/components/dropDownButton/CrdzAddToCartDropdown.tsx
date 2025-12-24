import React, { useEffect, useState } from "react";
import Dropdown from "react-bootstrap/Dropdown";
import DropdownButton from "react-bootstrap/DropdownButton";
import FormControl from "react-bootstrap/FormControl";
import Button from "react-bootstrap/Button";
import { FaCheck, FaTimes, FaPencilAlt, FaPlus } from "react-icons/fa";
import "./CrdzAddToCartDropdown.css"
import { addToCart } from "../../utilities/cartUtils";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { fetchCartByCustomerId, updateCartName } from "../../redux/cartSlice";

interface CartInterface {
  productObj: any,
  quantity: number,
  comboList: any,
  installationService: any,
  handleAddToCart: any
}

const CrdzAddToCartDropdown: React.FC<CartInterface> = ({ productObj, quantity, comboList, installationService, handleAddToCart }) => {
  const [customerCarts, setCustomerCarts] = useState<any>();
  const [existingCartList, setExistingCartList] = useState<any>();
  const [carts, setCarts] = useState<any[]>([]);
  const [isEditing, setIsEditing] = useState<number | null>(null);
  const [editValue, setEditValue] = useState<string>("");

  const dispatch = useDispatch<any>();
  const history = useNavigate();

  useEffect(() => {
    const savedCartStr = localStorage.getItem("customercarts");
    let existingCarts: any[] = [];
    if (savedCartStr && savedCartStr != "") {
      const savedCarts: any[] = JSON.parse(savedCartStr);
      setCustomerCarts(savedCarts);
      existingCarts = savedCarts!.map(cart => ({ id: cart.cartId, name: cart.cartName }));
      setExistingCartList(existingCarts)
    }

    let temporaryCarts: any[] = [];
    for (let i = 0; i < 5; i++) {
      temporaryCarts.push({ id: 0, name: "Cart " + (i + 1) })
    }
    let updatedCartNames = [...existingCarts, ...temporaryCarts];
    updatedCartNames = updatedCartNames.splice(0, 5);
    setCarts(updatedCartNames);

  }, [])

  const handleEditClick = (index: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setIsEditing(index);
    setEditValue(carts[index].name);
  };

  const handleAddCart = (cart: any, index: any) => {
    const addCartResponse = addToCart(cart.name, productObj, quantity, comboList, installationService, dispatch);
    if (addCartResponse) {
      handleAddToCart("Product added to cart successfully");
    } else {
      history("/login");
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEditValue(e.target.value);
  };

  const handleSave = async (index: number, id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    const updatedCarts = carts.map(item =>
      item.id === index ? { ...item, name: editValue } : item
    );
    setCarts(updatedCarts);
    if (existingCartList && existingCartList.length > 0) {
      let existingCart = existingCartList.find((x: any) => x.id == id);
      if (existingCart) {
        let data = { cartId: existingCart.id, cartName: editValue };
        const response = await dispatch(updateCartName(data)).unwrap();
        dispatch(fetchCartByCustomerId());
      }
    }
    setIsEditing(null);
  };

  const handleCancel = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsEditing(null);
  };

  const handleAddNew = (e: React.MouseEvent) => {
    e.stopPropagation();
    const newCartName = `Cart ${carts.length + 1}`;
    setCarts([...carts, newCartName]);
  };

  return (
    <DropdownButton
      id="add-to-cart-dropdown"
      title="ADD TO CART"
      variant="danger"
      autoClose={isEditing === null ? "outside" : false}
    >

      {carts.map((cart: any, index) => (
        <Dropdown.Item key={index} as="div" onClick={() => handleAddCart(cart, index)}>
          {isEditing === index ? (
            <div className="d-flex align-items-center">
              <FormControl
                type="text"
                value={editValue}
                onChange={handleInputChange}
                className="me-2"
                style={{
                  maxWidth: "300px",
                  flex: 1,
                  minWidth: "90px"
                }}
              />
              <Button
                size="sm"
                variant="link"
                onClick={(e) => handleSave(index, cart.id, e)}
                className="me-2"
              >
                <FaCheck color="green" size={16} />
              </Button>
              <Button
                size="sm"
                variant="link"
                onClick={handleCancel}
                className="me-2"
              >
                <FaTimes color="red" size={16} />
              </Button>
            </div>
          ) : (
            <div className="d-flex align-items-center justify-content-between cursor">
              <span><strong>{cart.name}</strong></span>
              <Button
                size="sm"
                variant="link"
                onClick={(e) => handleEditClick(index, e)}
              >
                <FaPencilAlt color="orange" size={16} />
              </Button>
            </div>
          )}
        </Dropdown.Item>
      ))}

      <Dropdown.Divider />
      {carts && carts.length < 5 &&
        < Dropdown.Item as="button" onClick={handleAddNew} className="d-flex align-items-center">
          <FaPlus className="me-2" />
          Add New
        </Dropdown.Item>
      }

    </DropdownButton>
  );
};

export default CrdzAddToCartDropdown;
