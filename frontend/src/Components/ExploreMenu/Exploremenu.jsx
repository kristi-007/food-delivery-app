import React from 'react'
import './Exploremenu.css';
import { menu_list } from '../../assets/assets';
const Exploremenu = ({category,setCategory}) => {
  return (
    <div className='explore-menu' id='explore-menu'>
        <h1>Explore Our Menu</h1>
        <p className='explore-menu-text' >Lorem ipsum dolor sit amet consectetur adipisicing elit. Aperiam, tenetur quia adipisci obcaecati quod placeat autem impedit, ducimus provident nam itaque dolor! Similique reiciendis rerum quasi atque amet ipsa tempore.</p>
        <div className="explore-menu-list">
            {menu_list.map((item,index)=>{
                return (
                    <div onClick={()=>setCategory(prev=>prev===item.menu_name?"All":item.menu_name)}  key={index} className="explore-menu-list-item">
                        <img  className={category===item.menu_name?"active":""} src={item.menu_image} alt="" />
                        <p>{item.menu_name}</p>
                    </div>
                )
            })}
        </div>
        <hr />
    </div>
  )
}

export default Exploremenu