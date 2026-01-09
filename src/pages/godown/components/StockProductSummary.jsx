import React from 'react';
import { Package, Filter, TrendingUp, AlertTriangle } from 'lucide-react';
import Card from '../../../components/ui/Card';
import StatusBadge from '../../../components/ui/StatusBadge';

const StockProductSummary = ({ product, totalExpired, totalLoss }) => {
    return (
        <Card className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                        <Package size={24} />
                    </div>
                    <div>
                        <p className="text-sm text-muted-foreground">Current Stock</p>
                        <h3 className="text-2xl font-bold text-foreground">
                            {product.quantity} <span className="text-sm font-medium text-muted-foreground">{product.unit}</span>
                        </h3>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-orange-50 flex items-center justify-center text-orange-600">
                        <Filter size={24} />
                    </div>
                    <div>
                        <p className="text-sm text-muted-foreground">Category</p>
                        <h3 className="text-lg font-bold text-foreground">{product.category}</h3>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
                        <TrendingUp size={24} />
                    </div>
                    <div>
                        <p className="text-sm text-muted-foreground">Status</p>
                        <div className="mt-1">
                            <StatusBadge
                                status={product.status === 'Out of Stock' ? 'Finish Stock' : product.status}
                                variant={
                                    product.status === 'Available' ? 'success' :
                                        product.status === 'Low Stock' ? 'warning' :
                                            product.status === 'Expired' ? 'danger' :
                                                product.status === 'Damaged' ? 'orange' :
                                                    product.status === 'Lost' ? 'default' :
                                                        product.status === 'Loss' ? 'purple' : 'error'
                                }
                            />
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-red-50 flex items-center justify-center text-red-600">
                        <AlertTriangle size={24} />
                    </div>
                    <div>
                        <p className="text-sm text-muted-foreground">Total Expired</p>
                        <h3 className="text-2xl font-bold text-foreground">
                            {totalExpired} <span className="text-sm font-medium text-muted-foreground">{product.unit}</span>
                        </h3>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-purple-50 flex items-center justify-center text-purple-600">
                        <TrendingUp className="rotate-180" size={24} />
                    </div>
                    <div>
                        <p className="text-sm text-muted-foreground">Total Loss</p>
                        <h3 className="text-2xl font-bold text-foreground">
                            {totalLoss}
                        </h3>
                    </div>
                </div>
            </div>
        </Card>
    );
};

export default StockProductSummary;
