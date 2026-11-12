// app/products/[slug]/page.tsx

import { getProductBySlug } from '@/lib/products';

interface PageProps {
  params: Promise<{ slug: string }>;
}

interface Product {
  id: string;
  name: string;
  slug: string;
  category: string;
  price: number;
  inventory: number;
  vendor: string;
}

async function getProduct(slug: string) {
  const res = await fetch(`https://example.com{slug}`);
  return res.json();
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { slug } = await params;
 console.log('slug ::::::::: ', slug);
//   const product = await getProduct(slug);

const mockProductDB: Product[] = [
  { id: '10', name: 'Wireless Mouse', slug: 'wireless-mouse', category: 'electronics', price: 29, inventory: 6, vendor: 'Microsoft'  }
];
  
  // 2. Fetch or find the product matching the slug
// const product = {
//     name: 'test',
//     price: 100,
//     description: 'some description ..'
// }

  const product = await getProductBySlug(slug);

  if (!product) {
    return (
      <div className="">
        <h1 className="">Product Not Found</h1>
        <p className="">We couldn't find the product you're looking for.</p>
      </div>
    );
  }

    return (
        <main className="">
            
            <div style={{display: 'flex', justifyContent: 'space-between', width: 'auto', maxWidth: 700, margin: '0 auto', border: '1px solid #999', borderRadius: 10, color: '#64748b'}}>
                <section style={{borderRight: '1px solid #999', width: '75%', padding: '10px 24px'}}>
                    <h1 className="" style={{fontSize: 24, paddingBottom: 14  }}>
                        {product.name}
                    </h1>
                    
                    <p className="" style={{fontSize: 18, paddingBottom: 10 }}>
                        by <span className="">{product.vendor}</span>
                    </p>

                    <div style={{border: '1px solid #333', padding: '8px', borderRadius: 8 }}>
                        <img src={`/img-unavailable-300x300.png`} />
                    </div>
                </section>

                <aside style={{borderLeft: '1px solid #999', width: '25%', padding: '10px 24px'}}>
                    <div className="" style={{fontSize: 14, paddingBottom: 10 }} >
                        Category:
                        <span className="" style={{ paddingLeft: 4 }}>
                        {product.category}
                        </span>
                    </div>

                    <div className="" style={{fontSize: 18, paddingBottom: 10 }}>
                        <span>
                            Unit Price<strong className="" style={{paddingLeft: 6}}>
                            ${product.price}.00
                            </strong>
                        </span>
                    </div>

                    <div className='' style={{fontSize: 18, paddingBottom: 10, color: '#059669' }}>
                        <span className={` ${product.inventory > 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {product.inventory} left in stock
                        </span>
                    </div>

                    <button 
                        disabled={product.inventory === 0}
                        className=""
                        style={{width: '100%', color: '#fff', padding: '4px 8px', textAlign: 'center', background: '#3b82f6'}}
                    >
                        {product.inventory > 0 ? 'Add to Cart' : 'Out of Stock'}
                    </button>

                </aside>
            </div>

                <div className='' style={{padding: '14px 24px', width: '99%', maxWidth: 700, margin: '0 auto', color: '#64748b' }}>
                    <h2 className="" style={{fontSize: 18, paddingBottom: 14  }}>
                        Product Description
                    </h2>
                    
                    <p className="" style={{fontSize: 18, paddingBottom: 10 }}>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam pellentesque massa non lectus fringilla facilisis. Morbi quis vehicula risus, id molestie nisi. Praesent sodales sodales dignissim. Pellentesque cursus odio sit amet odio laoreet suscipit in a ante. Morbi non dui sodales, convallis est vel, faucibus purus.
                    </p>

                    <ol style={{paddingLeft: 18}}>
                        <li>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</li>
                        <li>Nulla sagittis mi nec ante consequat, ac interdum metus rhoncus.</li>
                        <li>Sed id ligula a orci rutrum ultrices consectetur et magna.</li>
                    </ol>
                </div>
        </main>
    );
}
