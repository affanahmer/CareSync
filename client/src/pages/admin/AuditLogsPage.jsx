import React, { useState, useEffect } from 'react';
import api from '../../utils/axios';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '../../components/ui/Table';
import { ShieldAlert } from 'lucide-react';

const AuditLogsPage = () => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/audit')
      .then(res => {
        setLogs(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to load audit logs', err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900 flex items-center">
          <ShieldAlert className="h-6 w-6 mr-3 text-red-600" />
          System Audit Logs
        </h1>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Activity (Superadmin Only)</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="text-center py-10 text-gray-500">Loading logs...</div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Timestamp</TableHead>
                    <TableHead>User</TableHead>
                    <TableHead>Action / Endpoint</TableHead>
                    <TableHead>IP Address</TableHead>
                    <TableHead>Details</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {logs.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={5} className="text-center py-4 text-gray-500">No logs found.</TableCell>
                    </TableRow>
                  ) : (
                    logs.map(log => (
                      <TableRow key={log._id}>
                        <TableCell className="text-sm whitespace-nowrap text-gray-500">
                          {new Date(log.createdAt).toLocaleString()}
                        </TableCell>
                        <TableCell>
                          {log.user ? (
                            <div>
                              <div className="font-medium text-gray-900">{log.user.name}</div>
                              <div className="text-xs text-gray-500 capitalize">{log.user.role}</div>
                            </div>
                          ) : (
                            <span className="text-gray-400 italic">System / Unauthenticated</span>
                          )}
                        </TableCell>
                        <TableCell>
                          <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                            log.action.startsWith('DELETE') ? 'bg-red-100 text-red-800' :
                            log.action.startsWith('POST') ? 'bg-green-100 text-green-800' :
                            log.action.startsWith('PUT') ? 'bg-blue-100 text-blue-800' :
                            'bg-gray-100 text-gray-800'
                          }`}>
                            {log.action}
                          </span>
                        </TableCell>
                        <TableCell className="text-sm text-gray-500 font-mono">{log.ipAddress}</TableCell>
                        <TableCell className="text-sm text-gray-600 truncate max-w-xs">{log.details}</TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default AuditLogsPage;
