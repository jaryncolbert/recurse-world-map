import React from "react";

export function Legend() {
    return (
        <details className="map-legend">
            <summary>Map legend</summary>
            <div className="map-legend-items">
                <span className="circle-icon" role="img" aria-label="Green marker">
                    3
                </span>
                <span>
                    <strong>One location</strong>
                    <br />
                    Select to see details.
                </span>
                <div className="circle-cluster" role="img" aria-label="Grey cluster">
                    <div>13</div>
                </div>
                <span>
                    <strong>Nearby locations</strong>
                    <br />
                    Select to zoom in.
                </span>
            </div>
            <p>Numbers count Recursers.</p>
        </details>
    );
}
