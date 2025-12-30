import { useForm } from 'react-hook-form'
import './style.css'
import { useAuth } from '../auth/AuthContext'
import axiosInstance from '../utils/axiosInstance'

export default function AddProduct() {

    const { register, handleSubmit } = useForm()
    const { user } = useAuth()

    const onAddProduct = async (data) => {
        const res = await axiosInstance.post('/product/add-product', {
            name: data.name,
            price: data.price,
            category: data.category,
            inStock: true
        })

        alert(res.data.message)
    }

    return (
        <div className="add-product-container">
            <h2>Add Products</h2>

            <form autoComplete="off" onSubmit={handleSubmit(onAddProduct)}>
                <div className="input-field">
                    <label>Product Name</label>
                    <input type="text" {...register('name')} required />
                </div>

                <div className="input-field">
                    <label>Product Price</label>
                    <input type="number" {...register('price')} required />
                </div>

                <div className="input-field">
                    <label>Category</label>
                    <input type="text" {...register('category')} required />
                </div>

                <button type="submit">Add Product</button>
            </form>
        </div>
    )
}