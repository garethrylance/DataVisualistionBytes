import { useEffect, useRef, useMemo } from 'react';
import styled from 'styled-components';
import { Card, Button, Space } from 'antd';
import { DownloadOutlined } from '@ant-design/icons';
import { useTheme } from '../contexts/ThemeContext';
import { useOrganizationData } from '../contexts/OrganizationDataContext';
import * as d3 from 'd3';

interface Role {
  id: string;
  label: string;
  status: 'hired' | 'incremental' | 'backfill' | 'proposed';
}

interface TeamColumn {
  name: string;
  roles: Role[];
}

interface Location {
  name: string;
  teams: TeamColumn[];
}

const Container = styled.div`
  padding: 24px;
`;

const VisualizationCard = styled(Card) <{ $isDark: boolean }>`
  background-color: ${props => props.$isDark ? '#1f1f1f' : '#ffffff'};

  .ant-card-body {
    padding: 0;
    overflow-x: auto;
  }
`;

const ExportButtonContainer = styled.div`
  padding: 16px;
  display: flex;
  justify-content: flex-end;
  gap: 8px;
`;

const OrganizationChart = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const svgRef = useRef<SVGSVGElement>(null);
  const { csvData } = useOrganizationData();

  // Parse CSV helper function
  const parseCSV = (csv: string): { locations: Location[], specialRolesByLocation: Map<string, Role[]> } => {
    const lines = csv.trim().split('\n');

    // Expected format: Location,Team,RoleLabel,Status
    const dataByLocation = new Map<string, Map<string, Role[]>>();
    const specialRolesByLocation = new Map<string, Role[]>();

    for (let i = 1; i < lines.length; i++) {
      const values = lines[i].split(',').map(v => v.trim());
      if (values.length < 4) continue;

      const [location, team, roleLabel, status] = values;

      // If team is blank/empty, treat as special role for that location
      if (!team || team === '') {
        if (!specialRolesByLocation.has(location)) {
          specialRolesByLocation.set(location, []);
        }
        specialRolesByLocation.get(location)!.push({
          id: `${location}-special-${i}`,
          label: roleLabel,
          status: status as 'hired' | 'incremental' | 'backfill' | 'proposed'
        });
        continue;
      }

      if (!dataByLocation.has(location)) {
        dataByLocation.set(location, new Map());
      }

      const locationTeams = dataByLocation.get(location)!;
      if (!locationTeams.has(team)) {
        locationTeams.set(team, []);
      }

      const roles = locationTeams.get(team)!;
      roles.push({
        id: `${location}-${team}-${i}`,
        label: roleLabel,
        status: status as 'hired' | 'incremental' | 'backfill' | 'proposed'
      });
    }

    // Convert to Location[] format
    const locations: Location[] = [];
    dataByLocation.forEach((teams, locationName) => {
      const teamColumns: TeamColumn[] = [];
      teams.forEach((roles, teamName) => {
        teamColumns.push({ name: teamName, roles });
      });
      locations.push({ name: locationName, teams: teamColumns });
    });

    return { locations, specialRolesByLocation };
  };

  // Parse CSV data into organization structure
  const { locations: orgData, specialRolesByLocation } = useMemo(() => parseCSV(csvData), [csvData]);

  const getStyleString = () => {
    return `
      <style>
        .team-box { fill: #fafafa; stroke: #d9d9d9; stroke-width: 2; }
        .dark-theme .team-box { fill: #141414; stroke: #434343; }
        .role-hired { fill: #faad14; stroke: #d48806; stroke-width: 1; }
        .role-incremental { fill: #95de64; stroke: #73d13d; stroke-width: 1; }
        .role-backfill { fill: #d3adf7; stroke: #b37feb; stroke-width: 1; }
        .role-proposed { fill: #69b1ff; stroke: #4096ff; stroke-width: 1; }
        .role-text { font-size: 14px; font-weight: 500; fill: #000000; }
        .dark-theme .role-text { fill: #000000; }
        .legend-text { font-size: 12px; font-weight: 500; fill: #000000; }
        .dark-theme .legend-text { fill: #000000; }
        .location-box { fill: #f5f5f5; stroke: #8c8c8c; stroke-width: 2; }
        .dark-theme .location-box { fill: #262626; stroke: #595959; }
        .location-label { font-size: 15px; font-weight: 600; fill: #000000; }
        .dark-theme .location-label { fill: #ffffff; }
        .team-name { font-size: 14px; font-weight: 600; fill: #000000; }
        .dark-theme .team-name { fill: #ffffff; }
        .connection-line { stroke: #d9d9d9; stroke-width: 1; stroke-dasharray: 5, 5; opacity: 0.5; }
        .dark-theme .connection-line { stroke: #434343; }
      </style>
    `;
  };

  const exportAsSVG = () => {
    if (!svgRef.current) return;

    const svgElement = svgRef.current.cloneNode(true) as SVGSVGElement;
    const styleElement = document.createElementNS('http://www.w3.org/2000/svg', 'style');
    styleElement.textContent = getStyleString();
    svgElement.insertBefore(styleElement, svgElement.firstChild);

    const serializer = new XMLSerializer();
    const svgString = serializer.serializeToString(svgElement);
    const blob = new Blob([svgString], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = url;
    link.download = 'organization-chart.svg';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const exportAsPNG = () => {
    if (!svgRef.current) return;

    const svgElement = svgRef.current.cloneNode(true) as SVGSVGElement;

    // Get computed styles from the actual rendered elements
    const applyComputedStyles = (clonedEl: SVGElement, originalEl: SVGElement) => {
      if (originalEl instanceof SVGGraphicsElement || originalEl instanceof SVGTextElement) {
        const computedStyle = window.getComputedStyle(originalEl);

        // Apply relevant style properties
        const stylesToCopy = ['fill', 'stroke', 'stroke-width', 'stroke-dasharray', 'opacity', 'font-size', 'font-weight', 'font-family'];

        stylesToCopy.forEach(prop => {
          const value = computedStyle.getPropertyValue(prop);
          if (value && value !== 'none' && value !== '' && value !== '0') {
            clonedEl.setAttribute(prop, value);
          }
        });
      }
    };

    // Recursively apply computed styles to all SVG elements
    const processElements = (clonedEl: Element, originalEl: Element) => {
      if (clonedEl instanceof SVGElement && originalEl instanceof SVGElement) {
        applyComputedStyles(clonedEl, originalEl);
      }

      const clonedChildren = Array.from(clonedEl.children);
      const originalChildren = Array.from(originalEl.children);

      clonedChildren.forEach((clonedChild, i) => {
        if (originalChildren[i]) {
          processElements(clonedChild, originalChildren[i]);
        }
      });
    };

    processElements(svgElement, svgRef.current);

    const serializer = new XMLSerializer();
    const svgString = serializer.serializeToString(svgElement);
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();

    const svgBlob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);

    img.onload = () => {
      canvas.width = svgElement.width.baseVal.value;
      canvas.height = svgElement.height.baseVal.value;
      ctx?.drawImage(img, 0, 0);
      URL.revokeObjectURL(url);

      canvas.toBlob((blob) => {
        if (blob) {
          const pngUrl = URL.createObjectURL(blob);
          const link = document.createElement('a');
          link.href = pngUrl;
          link.download = 'organization-chart.png';
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          URL.revokeObjectURL(pngUrl);
        }
      });
    };

    img.src = url;
  };

  useEffect(() => {
    if (!svgRef.current) return;

    // Clear previous visualization
    d3.select(svgRef.current).selectAll('*').remove();

    // Configuration
    const margin = { top: 80, right: 20, bottom: 20, left: 140 };
    const teamWidth = 160;
    const teamSpacing = 10;
    const roleHeight = 36;
    const roleSpacing = 6;
    const locationHeight = 300;
    const locationSpacing = 20;
    const oxfordBoxWidth = 110;

    const numTeams = 5; // Pantheon, EOS Application, Flex Explorer, Chronos, Origin
    const totalWidth = margin.left + (numTeams * (teamWidth + teamSpacing)) + margin.right + 200;
    const totalHeight = margin.top + (2 * locationHeight) + locationSpacing + margin.bottom;

    // Create SVG
    const svg = d3.select(svgRef.current)
      .attr('width', totalWidth)
      .attr('height', totalHeight)
      .attr('class', isDark ? 'dark-theme' : 'light-theme');

    // Create a container group for zoom/pan
    const zoomGroup = svg.append('g');

    const g = zoomGroup.append('g')
      .attr('transform', `translate(${margin.left},${margin.top})`);

    // Add zoom behavior
    const zoom = d3.zoom<SVGSVGElement, unknown>()
      .scaleExtent([0.5, 3]) // Min and max zoom levels
      .on('zoom', (event) => {
        zoomGroup.attr('transform', event.transform.toString());
      });

    svg.call(zoom);

    // Legend (inside zoom group so it pans/zooms with diagram)
    const legend = zoomGroup.append('g')
      .attr('transform', `translate(${margin.left}, 20)`);

    const legendData = [
      { status: 'hired', label: 'Hired' },
      { status: 'incremental', label: 'Incremental' },
      { status: 'backfill', label: 'Backfill' },
      { status: 'proposed', label: 'Proposed' }
    ];

    legendData.forEach((item, i) => {
      const legendItem = legend.append('g')
        .attr('transform', `translate(${i * 135}, 0)`);

      legendItem.append('rect')
        .attr('width', 90)
        .attr('height', 26)
        .attr('rx', 4)
        .attr('class', `role-${item.status}`);

      legendItem.append('text')
        .attr('x', 45)
        .attr('y', 17)
        .attr('text-anchor', 'middle')
        .attr('class', 'legend-text')
        .text(item.label);
    });

    // Draw special boxes for each location (left side)
    const specialBoxX = -oxfordBoxWidth - 20;

    orgData.forEach((location, locIndex) => {
      const specialBoxY = locIndex * (locationHeight + locationSpacing);
      const locationSpecialRoles = specialRolesByLocation.get(location.name) || [];

      if (locationSpecialRoles.length > 0) {
        const specialGroup = g.append('g')
          .attr('transform', `translate(${specialBoxX}, ${specialBoxY})`);

        specialGroup.append('rect')
          .attr('width', oxfordBoxWidth)
          .attr('height', locationHeight - 10)
          .attr('rx', 6)
          .attr('class', 'location-box');

        specialGroup.append('text')
          .attr('x', oxfordBoxWidth / 2)
          .attr('y', 30)
          .attr('text-anchor', 'middle')
          .attr('class', 'location-label')
          .text(location.name);

        locationSpecialRoles.forEach((role: Role, i: number) => {
          const roleY = 50 + i * (roleHeight + roleSpacing + 10);

          specialGroup.append('rect')
            .attr('x', 8)
            .attr('y', roleY)
            .attr('width', oxfordBoxWidth - 16)
            .attr('height', roleHeight)
            .attr('rx', 4)
            .attr('class', `role-${role.status}`);

          specialGroup.append('text')
            .attr('x', oxfordBoxWidth / 2)
            .attr('y', roleY + roleHeight / 2 + 5)
            .attr('text-anchor', 'middle')
            .attr('class', 'role-text')
            .text(role.label);
        });
      }
    });

    // Draw matrix grid
    orgData.forEach((location, locIndex) => {
      const locationY = locIndex * (locationHeight + locationSpacing);

      // Draw team columns for this location
      location.teams.forEach((team, teamIndex) => {
        const teamX = teamIndex * (teamWidth + teamSpacing);

        const teamGroup = g.append('g')
          .attr('transform', `translate(${teamX}, ${locationY})`);

        // Team background box
        const maxRoles = Math.max(...orgData.map(loc => loc.teams[teamIndex]?.roles.length || 0));
        const teamHeight = Math.min(locationHeight - 10, maxRoles * (roleHeight + roleSpacing) + 60);

        teamGroup.append('rect')
          .attr('width', teamWidth)
          .attr('height', teamHeight)
          .attr('rx', 6)
          .attr('class', 'team-box');

        // Team name (only draw once at the top)
        if (locIndex === 0) {
          // Calculate total roles across all locations for this team
          const totalRoles = orgData.reduce((sum, loc) => {
            const teamData = loc.teams[teamIndex];
            return sum + (teamData?.roles.length || 0);
          }, 0);

          teamGroup.append('text')
            .attr('x', teamWidth / 2)
            .attr('y', -10)
            .attr('text-anchor', 'middle')
            .attr('class', 'team-name')
            .text(`${team.name} (${totalRoles})`);
        }

        // Roles
        team.roles.forEach((role, roleIndex) => {
          const roleY = 15 + roleIndex * (roleHeight + roleSpacing);

          teamGroup.append('rect')
            .attr('x', 8)
            .attr('y', roleY)
            .attr('width', teamWidth - 16)
            .attr('height', roleHeight)
            .attr('rx', 4)
            .attr('class', `role-${role.status}`);

          teamGroup.append('text')
            .attr('x', teamWidth / 2)
            .attr('y', roleY + roleHeight / 2 + 5)
            .attr('text-anchor', 'middle')
            .attr('class', 'role-text')
            .text(role.label);
        });
      });
    });

  }, [isDark, orgData, specialRolesByLocation]);

  return (
    <Container>
      <ExportButtonContainer>
        <Space>
          <Button icon={<DownloadOutlined />} onClick={exportAsSVG}>
            Export as SVG
          </Button>
          <Button icon={<DownloadOutlined />} onClick={exportAsPNG}>
            Export as PNG
          </Button>
        </Space>
      </ExportButtonContainer>
      <VisualizationCard $isDark={isDark}>
        <svg ref={svgRef}></svg>
      </VisualizationCard>
    </Container>
  );
};

export default OrganizationChart;
