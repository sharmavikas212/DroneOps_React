/**
 * Google Maps Presentation View (Web Fallback)
 * react-native-maps is native-only and unsupported on web.
 */

import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { DroneTelemetry } from '../../data/model/DroneTelemetry';
import { BreadcrumbPoint } from '../state/DashboardUiState';
import { colors } from '../../theme/colors';

export interface GoogleMapViewProps {
  telemetry: DroneTelemetry | null;
  breadcrumbs: BreadcrumbPoint[];
  isStale: boolean;
  height?: number;
  testID?: string;
  isAutoFollow?: boolean;
  zoomLevel?: number;
  onPanDrag?: () => void;
  onRecenter?: () => void;
  onZoomIn?: () => void;
  onZoomOut?: () => void;
}

export const GoogleMapView: React.FC<GoogleMapViewProps> = ({
  telemetry,
  height = 300,
  testID,
}) => {
  return (
    <View style={[styles.container, { height }]} testID={testID}>
      <Text style={styles.title}>Map View (Web Preview)</Text>
      <Text style={styles.subtitle}>
        {telemetry
          ? `Lat: ${telemetry.latitude.toFixed(5)}, Lon: ${telemetry.longitude.toFixed(5)}`
          : 'Waiting for telemetry...'}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    backgroundColor: colors.surface ?? '#0B0F14',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#1E293B',
  },
  title: {
    color: '#CBD5E1',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  subtitle: {
    color: '#64748B',
    fontSize: 13,
  },
});
