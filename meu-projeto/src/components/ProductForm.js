import React, { useState } from 'react';
import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';

const ProductForm = ({ onAddProduct }) => {
    const [title, setTitle] = useState('');
    const [price, setPrice] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        const newProduct = {
            id: Math.random(),
            title: title,
            price: price,
            // 💡 ALTERE AQUI: Mude este link para a imagem padrão do seu novo nicho (ex: Pet Shop, Doceria)
            image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?w=500',
            // 💡 ALTERE AQUI: Mude o texto da descrição padrão para o seu novo tema
            description: 'Item artístico de alta qualidade, produzido com técnicas tradicionais de aquarela.'
        };
        onAddProduct(newProduct);
        setTitle('');
        setPrice('');
    };

    return (
        <div className="surface-card p-4 shadow-2 border-round-xl mb-5 border-left-3 border-teal-500">
            <h3 className="mt-0 mb-4">Cadastrar Novo Produto</h3>
            <form onSubmit={handleSubmit} className="p-fluid grid">
                <div className="field col-12 md:col-5">
                    {/* 💡 ALTERE AQUI: Mude o label e o placeholder para o seu novo nicho */}
                    <label>Nome da Arte</label>
                    <InputText placeholder="Ex: Pôr do Sol em Aquarela" value={title} onChange={(e) => setTitle(e.target.value)} required />
                </div>
                <div className="field col-12 md:col-4">
                    <label>Preço Sugerido</label>
                    <InputText placeholder="Ex: 150.00" value={price} onChange={(e) => setPrice(e.target.value)} required />
                </div>
                <div className="field col-12 md:col-3 flex align-items-end">
                    <Button type="submit" label="Salvar no Inventário" icon="pi pi-save" className="p-button-teal" />
                </div>
            </form>
        </div>
    );
};

export default ProductForm;