import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// Translation resources
const resources = {
    en: {
        translation: {
            // Common
            home: 'Home',
            dashboard: 'Dashboard',
            episodes: 'Episodes',
            consultations: 'Consultations',
            workflow: 'Workflow',
            logout: 'Logout',
            login: 'Login',
            username: 'Username',
            password: 'Password',
            signIn: 'Sign In',
            signingIn: 'Signing in...',
            welcome: 'Welcome Back',

            // Navigation
            nurseDashboard: 'Nurse Dashboard',
            anesthesiaDashboard: 'Anesthesia Dashboard',
            nurseWorkflow: 'Nurse Workflow',
            anesthesiology: 'Anesthesiology',

            // Dashboard
            totalToday: 'Total Today',
            awaitingSignIn: 'Awaiting Sign-In',
            inProcedure: 'In Procedure',
            recovery: 'Recovery',
            discharged: 'Discharged',
            activeAlerts: 'Active Alerts',
            awaitingAssessment: 'Awaiting Assessment',
            inSedation: 'In Sedation',
            postSedation: 'Post-Sedation',
            completed: 'Completed',

            // Filters
            room: 'Room',
            all: 'All',
            room1: 'Room 1',
            room2: 'Room 2',
            room3: 'Room 3',
            recoveryRoom: 'Recovery',
            workflowState: 'Workflow State',
            examType: 'Exam Type',
            alerts: 'Alerts',
            withAlerts: 'With Alerts',
            withoutAlerts: 'Without Alerts',
            search: 'Search',
            searchPlaceholder: 'Name, Process #, Episode...',

            // Exam Types
            colonoscopy: 'Colonoscopy',
            eda: 'EDA',
            echoendoscopy: 'Echoendoscopy',
            cpre: 'CPRE',

            // Workflow States
            scheduled: 'Scheduled',
            inPreConsultation: 'In Pre-Consultation',
            validated: 'Validated',
            preSedationAssessment: 'Pre-Sedation Assessment',
            preProcedure: 'Pre-Procedure',
            timeOut: 'Time Out',
            signOut: 'Sign-Out',
            inFollowup: 'In Follow-up',
            awaitingHistology: 'Awaiting Histology',
            closed: 'Closed',
            cancelled: 'Cancelled',

            // Table Headers
            time: 'Time',
            patient: 'Patient',
            actions: 'Actions',
            status: 'Status',
            duration: 'Duration',
            asaClassification: 'ASA',
            sedationType: 'Sedation Type',

            // Actions
            refresh: 'Refresh',
            print: 'Print',
            printList: 'Print List',
            autoRefresh: 'Auto-refresh',
            update: 'Update',

            // Titles
            proceduresOfTheDay: 'Procedures of the Day',
            nursingProcedures: 'Procedures of the Day - Nursing',
            anesthesiaProcedures: 'Procedures of the Day - Anesthesiology',
            examDayDashboard: 'Exam Day Dashboard',

            // Status Messages
            liveConnected: 'Live Connected',
            disconnected: 'Disconnected',
            connecting: 'Connecting',

            // User Roles
            nurse: 'Nurse',
            nurseRole: 'Nurse Role',
            anesthesiologist: 'Anesthesiologist',

            // User Status
            available: 'Available',
            busy: 'Busy',
            away: 'Away',
            offline: 'Offline',

            // Profile Menu
            editProfile: 'Edit Profile',
            myInbox: 'My Inbox',
            tasks: 'Tasks',
            chats: 'Chats',
            wishlist: 'WishList',

            // Misc
            years: 'years',
            contactAdmin: 'Contact your administrator for access',
            allRightsReserved: 'All rights reserved',
            invalidCredentials: 'Invalid credentials. Please try again.',
            sinceLastMonth: 'Since last month',
            completionRate: 'Completion Rate',
            quickActions: 'Quick Actions',
            newSignIn: 'New Sign-In',
            processDischarge: 'Process Discharge',
            viewAlerts: 'View Alerts',
            recentActivity: 'Recent Activity',
            viewAll: 'View All',

            // Delete Confirmation
            areYouSure: 'Are you sure?',
            deleteWarning: 'You won\'t be able to revert this!',
            yesDeleteIt: 'Yes, delete it!',
            cancel: 'Cancel',
            deleted: 'Deleted!',
            deleteSuccess: 'Your record has been deleted.',
            ok: 'OK',

            // Toast Messages
            toastSuccess: 'Operation completed successfully!',
            toastError: 'An error occurred. Please try again.',
            toastWarning: 'Warning! Please check the entered data.',
            toastInfo: 'Info: Operation is in progress.',
            toastDefault: 'System notification.',
            recordDeleted: 'Record deleted successfully!',
            operationCancelled: 'Operation cancelled.',

            // Error Messages
            'errors.networkError': 'Network error. Please check your internet connection.',
            'errors.serverError': 'Server error. Please try again later.',
            'errors.unauthorized': 'Unauthorized. Please login again.',
            'errors.forbidden': 'Access denied. You don\'t have permission for this action.',
            'errors.notFound': 'Resource not found.',
            'errors.validationError': 'Validation error. Please check your input.',
            'errors.timeout': 'Request timeout. Please try again.',

            // Success Messages
            'success.saved': 'Saved successfully!',
            'success.updated': 'Updated successfully!',
            'success.deleted': 'Deleted successfully!',
            'success.created': 'Created successfully!',
        }
    },
    pt: {
        translation: {
            // Common
            home: 'Início',
            dashboard: 'Dashboard',
            episodes: 'Episódios',
            consultations: 'Consultas',
            workflow: 'Workflow',
            logout: 'Sair',
            login: 'Entrar',
            username: 'Utilizador',
            password: 'Palavra-passe',
            signIn: 'Entrar',
            signingIn: 'A entrar...',
            welcome: 'Bem-vindo',

            // Navigation
            nurseDashboard: 'Dashboard Enfermagem',
            anesthesiaDashboard: 'Dashboard Anestesiologia',
            nurseWorkflow: 'Workflow Enfermagem',
            anesthesiology: 'Anestesiologia',

            // Dashboard
            totalToday: 'Total Hoje',
            awaitingSignIn: 'Aguarda Sign-In',
            inProcedure: 'Em Procedimento',
            recovery: 'Recobro',
            discharged: 'Alta',
            activeAlerts: 'Alertas Ativos',
            awaitingAssessment: 'Aguarda Avaliação',
            inSedation: 'Em Sedação',
            postSedation: 'Pós-Sedação',
            completed: 'Concluídos',

            // Filters
            room: 'Sala',
            all: 'Todas',
            room1: 'Sala 1',
            room2: 'Sala 2',
            room3: 'Sala 3',
            recoveryRoom: 'Recobro',
            workflowState: 'Estado Workflow',
            examType: 'Tipo Exame',
            alerts: 'Alertas',
            withAlerts: 'Com Alertas',
            withoutAlerts: 'Sem Alertas',
            search: 'Pesquisar',
            searchPlaceholder: 'Nome, Nº Processo, Episódio...',

            // Exam Types
            colonoscopy: 'Colonoscopia',
            eda: 'EDA',
            echoendoscopy: 'Ecoendoscopia',
            cpre: 'CPRE',

            // Workflow States
            scheduled: 'Agendado',
            inPreConsultation: 'Em Consulta Pré',
            validated: 'Validado',
            preSedationAssessment: 'Avaliação Pre-Sedação',
            preProcedure: 'Pré-Procedimento',
            timeOut: 'Time Out',
            signOut: 'Sign-out',
            inFollowup: 'Em Follow-up',
            awaitingHistology: 'Aguarda Histologia',
            closed: 'Fechado',
            cancelled: 'Cancelado',

            // Table Headers
            time: 'Hora',
            patient: 'Paciente',
            actions: 'Ações',
            status: 'Estado',
            duration: 'Tempo',
            asaClassification: 'ASA',
            sedationType: 'Tipo Sedação',

            // Actions
            refresh: 'Atualizar',
            print: 'Imprimir',
            printList: 'Imprimir Lista',
            autoRefresh: 'Auto-refresh',
            update: 'Atualizar',

            // Titles
            proceduresOfTheDay: 'Procedimentos do Dia',
            nursingProcedures: 'Procedimentos do Dia - Enfermagem',
            anesthesiaProcedures: 'Procedimentos do Dia - Anestesiologia',
            examDayDashboard: 'Dia do Exame',

            // Status Messages
            liveConnected: 'Ligado',
            disconnected: 'Desligado',
            connecting: 'A ligar',

            // User Roles
            nurse: 'Enfermeira',
            nurseRole: 'Enfermeira',
            anesthesiologist: 'Anestesiologista',

            // User Status
            available: 'Disponível',
            busy: 'Ocupado',
            away: 'Ausente',
            offline: 'Offline',

            // Profile Menu
            editProfile: 'Editar Perfil',
            myInbox: 'Caixa de Entrada',
            tasks: 'Tarefas',
            chats: 'Conversas',
            wishlist: 'Lista de Desejos',

            // Misc
            years: 'anos',
            contactAdmin: 'Contacte o administrador para acesso',
            allRightsReserved: 'Todos os direitos reservados',
            invalidCredentials: 'Credenciais inválidas. Por favor, tente novamente.',
            sinceLastMonth: 'Desde o mês passado',
            completionRate: 'Taxa de Conclusão',
            quickActions: 'Ações Rápidas',
            newSignIn: 'Novo Sign-In',
            processDischarge: 'Processar Alta',
            viewAlerts: 'Ver Alertas',
            recentActivity: 'Atividade Recente',
            viewAll: 'Ver Tudo',

            // Delete Confirmation
            areYouSure: 'Tem a certeza?',
            deleteWarning: 'Não poderá reverter esta ação!',
            yesDeleteIt: 'Sim, eliminar!',
            cancel: 'Cancelar',
            deleted: 'Eliminado!',
            deleteSuccess: 'O registo foi eliminado.',
            ok: 'OK',

            // Toast Messages
            toastSuccess: 'Operação realizada com sucesso!',
            toastError: 'Ocorreu um erro. Por favor, tente novamente.',
            toastWarning: 'Atenção! Verifique os dados inseridos.',
            toastInfo: 'Informação: A operação está em progresso.',
            toastDefault: 'Notificação do sistema.',
            recordDeleted: 'Registo eliminado com sucesso!',
            operationCancelled: 'Operação cancelada.',

            // Error Messages
            'errors.networkError': 'Erro de rede. Verifique a sua ligação à internet.',
            'errors.serverError': 'Erro no servidor. Tente novamente mais tarde.',
            'errors.unauthorized': 'Não autorizado. Por favor, faça login novamente.',
            'errors.forbidden': 'Acesso negado. Não tem permissão para esta ação.',
            'errors.notFound': 'Recurso não encontrado.',
            'errors.validationError': 'Erro de validação. Verifique os dados inseridos.',
            'errors.timeout': 'Tempo de espera excedido. Tente novamente.',

            // Success Messages
            'success.saved': 'Guardado com sucesso!',
            'success.updated': 'Atualizado com sucesso!',
            'success.deleted': 'Eliminado com sucesso!',
            'success.created': 'Criado com sucesso!',
        }
    }
};

i18n
    .use(initReactI18next)
    .init({
        resources,
        lng: 'pt', // Default language (Portuguese)
        fallbackLng: 'en',
        interpolation: {
            escapeValue: false // React already escapes values
        }
    });

// Update HTML lang attribute when language changes
i18n.on('languageChanged', (lng) => {
    document.documentElement.setAttribute('lang', lng);
});

export default i18n;
