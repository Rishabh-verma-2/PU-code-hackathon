import { Document, Page, Text, View, StyleSheet, Font } from '@react-pdf/renderer';

// Register standard fonts
Font.register({
    family: 'Helvetica',
    fonts: [
        { src: 'https://fonts.gstatic.com/s/helveticaneue/v1/1PTSg8zYS_SKfqQ6vKJy-P8.ttf' }, // Regular
        { src: 'https://fonts.gstatic.com/s/helveticaneue/v1/1PTSg8zYS_SKfqQ6vKJy-P8.ttf', fontWeight: 'bold' }, // Bold (using same for demo if real boldness needed, better to use proper font files)
    ]
});

const styles = StyleSheet.create({
    page: {
        padding: 40,
        fontFamily: 'Helvetica',
        fontSize: 10,
        color: '#333',
    },
    header: {
        marginBottom: 20,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
        paddingBottom: 20,
    },
    brand: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#2563EB', // Blue-600
        marginBottom: 4,
    },
    brandSub: {
        fontSize: 10,
        color: '#666',
    },
    invoiceTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        textTransform: 'uppercase',
        color: '#111',
    },
    metaGrid: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 30,
    },
    metaCol: {
        width: '45%',
    },
    label: {
        fontSize: 8,
        color: '#666',
        textTransform: 'uppercase',
        marginBottom: 4,
        fontWeight: 'bold',
    },
    value: {
        fontSize: 10,
        marginBottom: 10,
    },
    table: {
        width: '100%',
        marginTop: 20,
        marginBottom: 20,
    },
    tableHeader: {
        flexDirection: 'row',
        backgroundColor: '#F3F4F6',
        padding: 8,
        borderBottomWidth: 1,
        borderBottomColor: '#E5E7EB',
    },
    tableRow: {
        flexDirection: 'row',
        padding: 8,
        borderBottomWidth: 1,
        borderBottomColor: '#E5E7EB',
    },
    col1: { width: '40%' },
    col2: { width: '20%', textAlign: 'right' },
    col3: { width: '20%', textAlign: 'right' },
    col4: { width: '20%', textAlign: 'right' },

    totalSection: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        marginTop: 10,
    },
    totalRow: {
        flexDirection: 'row',
        marginBottom: 4,
        width: '50%',
        justifyContent: 'space-between',
    },
    grandTotal: {
        borderTopWidth: 1,
        borderTopColor: '#333',
        marginTop: 8,
        paddingTop: 8,
    },
    totalLabel: {
        fontSize: 10,
        fontWeight: 'bold',
    },
    totalValue: {
        fontSize: 12,
        fontWeight: 'bold',
    },
    footer: {
        position: 'absolute',
        bottom: 30,
        left: 40,
        right: 40,
        textAlign: 'center',
        color: '#9CA3AF',
        fontSize: 8,
        borderTopWidth: 1,
        borderTopColor: '#eee',
        paddingTop: 10,
    },
});

interface InvoiceDocumentProps {
    order: any;
}

export default function InvoiceDocument({ order }: InvoiceDocumentProps) {
    if (!order) return null;

    // Helper to parse currency string to number
    const amountVal = parseFloat(order.amount.replace(/[^0-9.-]+/g, ""));
    const tax = amountVal * 0.05; // Assuming 5% tax for demo
    const total = amountVal + tax;

    return (
        <Document>
            <Page size="A4" style={styles.page}>
                {/* Header */}
                <View style={styles.header}>
                    <View>
                        <Text style={styles.brand}>SmartFasal</Text>
                        <Text style={styles.brandSub}>Connecting Farmers & Buyers Direct</Text>
                    </View>
                    <View style={{ alignItems: 'flex-end' }}>
                        <Text style={styles.invoiceTitle}>Tax Invoice</Text>
                        <Text style={{ fontSize: 10, color: '#666' }}>#{order.id}</Text>
                    </View>
                </View>

                {/* Meta Info */}
                <View style={styles.metaGrid}>
                    <View style={styles.metaCol}>
                        <Text style={styles.label}>Billed To:</Text>
                        <Text style={[styles.value, { fontWeight: 'bold' }]}>FreshMart Retail</Text>
                        <Text style={styles.value}>
                            123, Retail Lane, Urban District,{'\n'}
                            Bangalore, KA - 560100
                        </Text>
                    </View>
                    <View style={styles.metaCol}>
                        <Text style={styles.label}>Sold By:</Text>
                        <Text style={[styles.value, { fontWeight: 'bold' }]}>{order.seller}</Text>
                        <Text style={styles.value}>
                            Verified SmartFasal Partner{'\n'}
                            Farm Registration: #FR-{order.seller.substring(0, 3).toUpperCase()}99
                        </Text>
                    </View>
                </View>

                <View style={styles.metaGrid}>
                    <View style={styles.metaCol}>
                        <Text style={styles.label}>Invoice Date:</Text>
                        <Text style={styles.value}>{order.deliveryDate}</Text>
                    </View>
                    <View style={styles.metaCol}>
                        <Text style={styles.label}>Order Date:</Text>
                        <Text style={styles.value}>{order.date}</Text>
                    </View>
                </View>

                {/* Table */}
                <View style={styles.table}>
                    <View style={styles.tableHeader}>
                        <Text style={[styles.col1, { fontWeight: 'bold' }]}>Description</Text>
                        <Text style={[styles.col2, { fontWeight: 'bold' }]}>Quantity</Text>
                        <Text style={[styles.col3, { fontWeight: 'bold' }]}>Rate</Text>
                        <Text style={[styles.col4, { fontWeight: 'bold' }]}>Amount</Text>
                    </View>
                    <View style={styles.tableRow}>
                        <Text style={styles.col1}>{order.crop}</Text>
                        <Text style={styles.col2}>{order.quantity}</Text>
                        <Text style={styles.col3}>{order.amount}</Text>
                        <Text style={styles.col4}>{order.amount}</Text>
                    </View>
                </View>

                {/* Totals */}
                <View style={styles.totalSection}>
                    <View style={{ width: '50%' }}>
                        <View style={styles.totalRow}>
                            <Text>Subtotal:</Text>
                            <Text>{order.amount}</Text>
                        </View>
                        <View style={styles.totalRow}>
                            <Text>Handling Charges (0%):</Text>
                            <Text>₹ 0.00</Text>
                        </View>
                        <View style={styles.totalRow}>
                            <Text>Tax (Included):</Text>
                            <Text>₹ 0.00</Text>
                        </View>
                        <View style={[styles.totalRow, styles.grandTotal]}>
                            <Text style={styles.totalLabel}>Total Amount:</Text>
                            <Text style={styles.totalValue}>{order.amount}</Text>
                        </View>
                    </View>
                </View>

                {/* Footer */}
                <View style={styles.footer}>
                    <Text>
                        This is a system-generated invoice and does not require a physical signature.{'\n'}
                        SmartFasal Inc. | support@smartfasal.com | +91 98765 43210
                    </Text>
                </View>
            </Page>
        </Document>
    );
}
