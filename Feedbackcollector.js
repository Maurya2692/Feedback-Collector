import React from 'react'
import Dialog from '@mui/material/Dialog';
import { DialogContent, DialogActions } from '@mui/material';
import Button from '@mui/material/Button';

class Feedbackcollector extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            happy: 0,
            neutral: 0,
            sad: 0,
            isDialogOpen: false
        }
        this.handleOpenDialog = this.handleOpenDialog.bind(this)
    }
    handleOpenDialog = () => {
        this.setState({ isDialogOpen: true })
    }
    handleCloseDialog = () => {
        this.setState({ isDialogOpen: false })
    }

    render() {
        return (
            <div>
                <button onClick={this.handleOpenDialog}>Submit Feedback</button>
                <Dialog open={this.state.isDialogOpen} onClose={this.handleCloseDialog}>
                    <DialogContent>
                        <button onClick={() => {
                            this.setState({ happy: this.state.happy + 1 })
                        }}>Happy</button>
                        <button onClick={() => {
                            this.setState({ neutral: this.state.neutral + 1 })
                        }}>Neutral</button>
                        <button onClick={() => {
                            this.setState({ sad: this.state.sad + 1 })
                        }}>Sad</button>
                    </DialogContent>
                    <DialogActions>
                        <button onClick={this.handleCloseDialog}>
                            Cancel
                        </button>
                    </DialogActions>
                </Dialog>

                <div>
                    Happy:{this.state.happy}<br />
                    Neutral:{this.state.neutral}<br />
                    Sad:{this.state.sad}<br />
                </div>
            </div>)
    }
}

export default Feedbackcollector;