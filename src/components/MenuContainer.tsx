import React, { useState } from 'react';

interface MenuItem {
  id: string;
  label: string;
  children?: MenuItem[];
}

const menuData: MenuItem[] = [
  {
    id: 'dashboard',
    label: 'Dashboard'
  },
  {
    id: 'reports',
    label: 'Reports',
    children: [
      { id: 'sales-report', label: 'Sales Report' },
      { id: 'user-report', label: 'User Report' },
      { id: 'analytics', label: 'Analytics' }
    ]
  },
  {
    id: 'settings',
    label: 'Settings',
    children: [
      { id: 'profile', label: 'Profile' },
      { id: 'preferences', label: 'Preferences' },
      { id: 'security', label: 'Security' }
    ]
  },
  {
    id: 'help',
    label: 'Help'
  }
];

function MenuContainer() {
  const [activeParent, setActiveParent] = useState<string | null>(null);

  const handleParentClick = (parentId: string) => {
    setActiveParent(activeParent === parentId ? null : parentId);
  };

  return (
    <nav style={{ 
      backgroundColor: '#f8f9fa', 
      borderBottom: '1px solid #dee2e6',
      padding: '0',
      position: 'sticky',
      top: 0,
      zIndex: 1000,
      width: '100%',
      boxSizing: 'border-box'
    }}>
      <ul style={{ 
        listStyle: 'none', 
        margin: 0, 
        padding: '0 16px', 
        display: 'flex',
        position: 'relative',
        width: '100%',
        boxSizing: 'border-box'
      }}>
        {menuData.map((item) => (
          <li key={item.id} style={{ position: 'relative' }}>
            <button
              onClick={() => item.children && handleParentClick(item.id)}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#e9ecef'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
              style={{
                background: 'none',
                border: 'none',
                color: '#212529',
                padding: '8px 16px',
                cursor: 'pointer',
                fontSize: '14px',
                fontFamily: 'system-ui, -apple-system, sans-serif',
                transition: 'background-color 0.15s ease-in-out'
              }}
            >
              {item.label}
              {item.children && <span style={{ marginLeft: '5px' }}>▼</span>}
            </button>
            
            {item.children && activeParent === item.id && (
              <ul style={{
                position: 'absolute',
                top: '100%',
                left: 0,
                backgroundColor: 'white',
                listStyle: 'none',
                margin: 0,
                padding: '4px 0',
                minWidth: '180px',
                boxShadow: '0 2px 10px rgba(0,0,0,0.15)',
                border: '1px solid #dee2e6',
                borderRadius: '4px',
                zIndex: 1000
              }}>
                {item.children.map((child) => (
                  <li key={child.id}>
                    <button
                      onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f8f9fa'}
                      onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: '#212529',
                        padding: '8px 16px',
                        cursor: 'pointer',
                        fontSize: '13px',
                        width: '100%',
                        textAlign: 'left',
                        fontFamily: 'system-ui, -apple-system, sans-serif',
                        transition: 'background-color 0.15s ease-in-out'
                      }}
                    >
                      {child.label}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default MenuContainer;