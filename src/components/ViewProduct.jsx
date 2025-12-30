import { useEffect, useState } from "react"
import axiosInstance from "../utils/axiosInstance"
import "./style.css"

export default function ViewProduct() {

    const [products, setProducts] = useState([])
    const [editData, setEditData] = useState(null)

    const getProducts = async () => {
        const res = await axiosInstance.get('/product/get-products')
        if (res.data.status) {
            setProducts(res.data.message)
        }
    }

    useEffect(() => {
        getProducts()
    }, [])

    const deleteProduct = async (id) => {
        const res = await axiosInstance.delete(`/product/delete-product/${id}`)
        alert(res.data.message)
        getProducts()
    }

    const updateProduct = async () => {
        const res = await axiosInstance.put(
            `/product/update-product/${editData._id}`,
            {
                name: editData.name,
                price: editData.price,
                category: editData.category,
                inStock: editData.inStock
            }
        )

        alert(res.data.message)
        setEditData(null)
        getProducts()
    }

    return (
        <>
            <div className="view-product-container">
                <h2>View Product</h2>

                <table>
                    <thead>
                        <tr>
                            <th>#</th>
                            <th>Name</th>
                            <th>Price</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {products.length === 0 ? (
                            <tr>
                                <td colSpan="4">No products available.</td>
                            </tr>
                        ) : (
                            products.map((p, index) => (
                                <tr key={p._id}>
                                    <td>{index + 1}</td>
                                    <td>{p.name}</td>
                                    <td>{p.price}</td>
                                    <td>
                                        <button className="edit-btn" onClick={() => setEditData(p)}>Edit</button>
                                        <button className="delete-btn" onClick={() => deleteProduct(p._id)}>Delete</button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {editData && (
                <div className="confirm">
                    <div className="confirm-content">
                        <h3>Edit Product</h3>

                        <input
                            value={editData.name}
                            onChange={e => setEditData({ ...editData, name: e.target.value })}
                        />

                        <input
                            value={editData.price}
                            onChange={e => setEditData({ ...editData, price: e.target.value })}
                        />

                        <div className="confirm-buttons">
                            <button className="update-btn" onClick={updateProduct}>Update</button>
                            <button className="cancel-btn" onClick={() => setEditData(null)}>Cancel</button>
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}