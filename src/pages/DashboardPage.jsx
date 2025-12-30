import React from 'react';
import { Card, Row, Col } from '@douyinfe/semi-ui';

const DashboardPage = () => {
  return (
    <div>
      <h2 style={{ marginBottom: '24px' }}>工作台概览</h2>
      <Row gutter={[16, 16]}>
        <Col span={6} xs={24} sm={12} md={6}>
            <Card title="总销售额" style={{ height: 180 }}>
                <div style={{ fontSize: '24px', fontWeight: 'bold' }}>¥ 126,560</div>
                <div style={{ marginTop: '12px', color: 'var(--semi-color-text-2)' }}>周同比 12% ▲</div>
            </Card>
        </Col>
        <Col span={6} xs={24} sm={12} md={6}>
            <Card title="访问量" style={{ height: 180 }}>
                 <div style={{ fontSize: '24px', fontWeight: 'bold' }}>8,846</div>
                 <div style={{ marginTop: '12px', color: 'var(--semi-color-text-2)' }}>日同比 5% ▼</div>
            </Card>
        </Col>
        <Col span={6} xs={24} sm={12} md={6}>
            <Card title="支付笔数" style={{ height: 180 }}>
                 <div style={{ fontSize: '24px', fontWeight: 'bold' }}>6,560</div>
                 <div style={{ marginTop: '12px', color: 'var(--semi-color-text-2)' }}>转化率 74%</div>
            </Card>
        </Col>
        <Col span={6} xs={24} sm={12} md={6}>
            <Card title="运营活动效果" style={{ height: 180 }}>
                 <div style={{ fontSize: '24px', fontWeight: 'bold' }}>78%</div>
                 <div style={{ marginTop: '12px', color: 'var(--semi-color-text-2)' }}>周同比 12% ▲</div>
            </Card>
        </Col>
      </Row>
      
      <div style={{ marginTop: '24px' }}>
        <Card title="近期动态">
            <p>系统已升级至 v2.0.0 版本</p>
            <p style={{ color: 'var(--semi-color-text-2)', fontSize: '12px' }}>2024-12-30 10:00:00</p>
            <div style={{ height: '1px', background: 'var(--semi-color-border)', margin: '12px 0' }}></div>
            <p>新增多端适配支持</p>
            <p style={{ color: 'var(--semi-color-text-2)', fontSize: '12px' }}>2024-12-29 14:30:00</p>
        </Card>
      </div>
    </div>
  );
};

export default DashboardPage;
