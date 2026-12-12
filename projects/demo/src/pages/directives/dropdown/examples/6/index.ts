import {Component, signal} from '@angular/core';
import {changeDetection} from '@demo/emulate/change-detection';
import {TuiButton, TuiDropdown} from '@taiga-ui/core';

@Component({
    imports: [TuiButton, TuiDropdown],
    templateUrl: './index.html',
    changeDetection,
})
export default class Example {
    protected readonly visible = signal(true);
    protected readonly open = signal(false);

    protected toggleHost(): void {
        this.visible.update((visible) => !visible);

        if (this.visible()) {
            this.open.set(false);
        }
    }
}
